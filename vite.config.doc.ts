import { resolve } from "node:path";
import { globSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import ts from "typescript";

export type PropSchema = Record<string, "boolean" | "number" | "string" | "other">;

export interface PropMetadata {
  base: number;
  schemas: PropSchema[];
  elements: Record<string, number>;
  wrappers: Record<string, number>;
}

function snippetProps(): PropMetadata {
  const entry = resolve(import.meta.dirname, "src/index.ts");
  const virtual = resolve(import.meta.dirname, "docs/.snippet-props.ts").replaceAll("\\", "/");
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    types: [],
  };
  const program = ts.createProgram([entry], options);
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(entry)!;
  const declarations = [
    "import type * as W from '../src/index';",
    "import type { JSX } from 'react/jsx-runtime';",
    "export type Elements = JSX.IntrinsicElements;",
  ];
  for (const symbol of checker.getExportsOfModule(checker.getSymbolAtLocation(source)!)) {
    const signature = checker.getTypeOfSymbolAtLocation(symbol, source).getCallSignatures()[0];
    if (!signature) continue;
    const defaults = signature.getDeclaration()?.typeParameters?.map((p) => p.default?.getText());
    const args = defaults?.length ? `<${defaults.join(",")}>` : "";
    declarations.push(`export type ${symbol.name} = Parameters<typeof W.${symbol.name}${args}>[0];`);
  }
  // Instantiate polymorphic props at their declared defaults without writing a file.
  const host = ts.createCompilerHost(options);
  const read = host.readFile, exists = host.fileExists;
  host.readFile = (file) => file === virtual ? declarations.join("\n") : read(file);
  host.fileExists = (file) => file === virtual || exists(file);
  const propsProgram = ts.createProgram([entry, virtual], options, host);
  const errors = ts.getPreEmitDiagnostics(propsProgram).filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) throw new Error(ts.formatDiagnostics(errors, {
    getCanonicalFileName: (file) => file,
    getCurrentDirectory: () => import.meta.dirname,
    getNewLine: () => "\n",
  }));
  const propsChecker = propsProgram.getTypeChecker();
  const propsSource = propsProgram.getSourceFile(virtual)!;
  const schemas: PropSchema[] = [];
  const interned = new Map<string, number>();
  const schema = (type: ts.Type, parent: PropSchema = {}) => {
    const props: PropSchema = {};
    for (const prop of propsChecker.getPropertiesOfType(type)) {
      if (/^(on[A-Z]|ref$|key$|children$)/.test(prop.name)) continue;
      const value = propsChecker.getNonNullableType(propsChecker.getTypeOfSymbolAtLocation(prop, propsSource));
      const members = value.isUnion() ? value.types : [value];
      props[prop.name] = members.every((t) => t.flags & ts.TypeFlags.BooleanLike) ? "boolean"
        : members.every((t) => t.flags & ts.TypeFlags.NumberLike) ? "number"
        : members.every((t) => t.flags & ts.TypeFlags.StringLike) ? "string" : "other";
    }
    for (const [name, kind] of Object.entries(props)) {
      if (parent[name] === kind) delete props[name];
    }
    const key = JSON.stringify(props);
    let index = interned.get(key);
    if (index === undefined) {
      index = schemas.length;
      interned.set(key, index);
      schemas.push(props);
    }
    return index;
  };
  const elements: Record<string, number> = {}, wrappers: Record<string, number> = {};
  const exports = propsChecker.getExportsOfModule(propsChecker.getSymbolAtLocation(propsSource)!);
  const intrinsic = exports.find((symbol) => symbol.name === "Elements")!;
  const tags = propsChecker.getPropertiesOfType(propsChecker.getDeclaredTypeOfSymbol(intrinsic));
  const div = tags.find((tag) => tag.name === "div")!;
  // Store shared native props explicitly, independent of module export order.
  const base = schema(propsChecker.getTypeOfSymbolAtLocation(div, propsSource));
  for (const tag of tags) {
    elements[tag.name] = schema(propsChecker.getTypeOfSymbolAtLocation(tag, propsSource), schemas[base]);
  }
  for (const symbol of exports.filter((symbol) => symbol !== intrinsic)) {
    wrappers[symbol.name] = schema(propsChecker.getDeclaredTypeOfSymbol(symbol), schemas[base]);
  }
  return { base, schemas, elements, wrappers };
}

const input = globSync("**/*.html", { cwd: import.meta.dirname, exclude: ["node_modules/**", "dist/**"] }).reduce(
  (acc, file) => {
    acc[file.replace(/\.html$/, "")] = resolve(import.meta.dirname, file);
    return acc;
  },
  {} as Record<string, string>,
);

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), {
    name: "sheerly-snippet-props",
    async handleHotUpdate({ file, server }) {
      if (file.startsWith(resolve(import.meta.dirname, "src") + "/") && /\.tsx?$/.test(file)) {
        await server.restart();
        return [];
      }
    },
  }],
  define: { __SHEERLY_SNIPPET_PROPS__: JSON.stringify(snippetProps()) },
  build: {
    // External CSS files, not inlined data: URLs — show-case.html and docs toggle theme stylesheets via `disabled`.
    assetsInlineLimit: (filePath) => (filePath.endsWith(".css") ? false : undefined),
    rollupOptions: {
      input,
    },
  },
});
