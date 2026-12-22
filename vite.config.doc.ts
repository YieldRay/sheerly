import { resolve } from "node:path";
import { globSync, readFileSync, readdirSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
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

interface WrapperMetadata {
  name: string;
  signature: string;
  jsDoc?: string;
}

interface ComponentSourceMetadata {
  wrappers: WrapperMetadata[];
  types: { name: string; declaration: string }[];
}

interface SourceAnalysis {
  props: PropMetadata;
  components: Record<string, ComponentSourceMetadata>;
}

interface DocsRow {
  name: string;
  type: string;
  default: string;
  desc: string;
}

interface ComponentDocsData {
  slug: string;
  name: string;
  description: string;
  props: DocsRow[];
  css: DocsRow[];
}

const root = import.meta.dirname;
const srcDir = resolve(root, "src");
const readText = (path: string) => readFileSync(resolve(root, path), "utf8");

const stripCommentStars = (comment: string): string =>
  comment
    .replace(/^\s*\/\*+/, "")
    .replace(/\*+\/\s*$/, "")
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, ""))
    .join("\n")
    .trim();

const leadingComment = (text: string): string => {
  const match = text.match(/^\s*\/\*[\s\S]*?\*\//);
  return match ? stripCommentStars(match[0]) : "";
};

const lastJsDoc = (text: string): string | undefined => {
  const docs = [...text.matchAll(/\/\*\*[\s\S]*?\*\//g)];
  return docs.length ? stripCommentStars(docs[docs.length - 1][0]) : undefined;
};

const componentSlugs = (): string[] =>
  readdirSync(srcDir)
    .filter((file) => file.endsWith(".css") && file !== "index.css" && file !== "root.css" && !file.startsWith("root."))
    .map((file) => file.slice(0, -4));

function analyzeComponentFile(file: ts.SourceFile, checker: ts.TypeChecker): ComponentSourceMetadata {
  const wrappers: WrapperMetadata[] = [];
  const types: ComponentSourceMetadata["types"] = [];
  for (const statement of file.statements) {
    if (!(ts.isFunctionDeclaration(statement) || ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement))) {
      continue;
    }
    if (!statement.name || !ts.isIdentifier(statement.name)) continue;
    if (!statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (!ts.isFunctionDeclaration(statement)) {
      if (statement.name.text.endsWith("Props")) {
        types.push({ name: statement.name.text, declaration: statement.getText(file).replace(/\r/g, "") });
      }
      continue;
    }
    const symbol = checker.getSymbolAtLocation(statement.name);
    const signature = symbol ? checker.getTypeOfSymbolAtLocation(symbol, file).getCallSignatures()[0] : undefined;
    const jsDoc = lastJsDoc(file.text.slice(statement.getFullStart(), statement.getStart(file)));
    wrappers.push({
      name: statement.name.text,
      signature: signature
        ? checker.signatureToString(signature, statement, ts.TypeFormatFlags.NoTruncation)
        : statement.getText(file).replace(/\r/g, ""),
      ...(jsDoc ? { jsDoc } : {}),
    });
  }
  return { wrappers, types };
}

function analyzeSource(): SourceAnalysis {
  const entry = resolve(srcDir, "index.ts");
  const virtual = resolve(root, "docs/.snippet-props.ts").replaceAll("\\", "/");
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
    getCurrentDirectory: () => root,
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

  const components = Object.fromEntries(
    componentSlugs().map((name) => {
      const file = program.getSourceFile(resolve(srcDir, `${name}.tsx`));
      if (!file) throw new Error(`manifest: no TypeScript wrapper source for '${name}'`);
      return [name, analyzeComponentFile(file, checker)];
    }),
  );

  return { props: { base, schemas, elements, wrappers }, components };
}

const objectField = (object: ts.ObjectLiteralExpression, key: string): ts.Expression | undefined =>
  object.properties.find(
    (property): property is ts.PropertyAssignment =>
      ts.isPropertyAssignment(property) && ts.isIdentifier(property.name) && property.name.text === key,
  )?.initializer;

function readComponentDocs(): ComponentDocsData[] {
  const cssSlugs = componentSlugs().sort();
  const docsSlugs = readdirSync(srcDir)
    .filter((file) => file.endsWith(".docs.tsx"))
    .map((file) => file.slice(0, -".docs.tsx".length))
    .sort();
  const missingDocs = cssSlugs.find((slug) => !docsSlugs.includes(slug));
  if (missingDocs) throw new Error(`manifest: missing src/${missingDocs}.docs.tsx`);
  const missingComponent = docsSlugs.find((slug) => !cssSlugs.includes(slug));
  if (missingComponent) throw new Error(`manifest: src/${missingComponent}.docs.tsx has no src/${missingComponent}.css`);

  return cssSlugs.map((slug) => {
    const file = `src/${slug}.docs.tsx`;
    const source = ts.createSourceFile(
      resolve(root, file),
      readText(file),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const constants = new Map<string, string>([
      ["UNSET", '""'],
      ["NONE", "\u2014"],
    ]);
    const literal = (node: ts.Expression): string | undefined => {
      if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isNumericLiteral(node)) return node.text;
      if (ts.isIdentifier(node)) return constants.get(node.text);
      if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node)) {
        return literal(node.expression);
      }
      if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
        const left = literal(node.left), right = literal(node.right);
        return left !== undefined && right !== undefined ? left + right : undefined;
      }
      return undefined;
    };
    for (const statement of source.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name) || !declaration.initializer) continue;
        const value = literal(declaration.initializer);
        if (value !== undefined && !constants.has(declaration.name.text)) constants.set(declaration.name.text, value);
      }
    }
    const exported = source.statements.find(
      (statement): statement is ts.ExportAssignment => ts.isExportAssignment(statement) && !statement.isExportEquals,
    );
    let expression = exported?.expression;
    while (
      expression &&
      (ts.isParenthesizedExpression(expression) || ts.isAsExpression(expression) || ts.isSatisfiesExpression(expression))
    ) {
      expression = expression.expression;
    }
    if (!expression || !ts.isObjectLiteralExpression(expression)) {
      throw new Error(`manifest: ${file} must export default an object literal`);
    }
    const object = expression;
    const stringField = (node: ts.ObjectLiteralExpression, key: string, label: string): string => {
      const value = objectField(node, key);
      const text = value ? literal(value) : undefined;
      if (text === undefined) throw new Error(`manifest: ${file} ${label} has no static string '${key}'`);
      return text;
    };
    const rows = (key: "props" | "css"): DocsRow[] => {
      const node = objectField(object, key);
      if (!node) return [];
      if (!ts.isArrayLiteralExpression(node)) throw new Error(`manifest: ${file} '${key}' must be an array literal`);
      return node.elements.map((element) => {
        if (!ts.isObjectLiteralExpression(element)) {
          throw new Error(`manifest: ${file} '${key}' has a non-object row`);
        }
        return {
          name: stringField(element, "name", `${key} row`),
          type: stringField(element, "type", `${key} row`),
          default: stringField(element, "default", `${key} row`),
          desc: stringField(element, "desc", `${key} row`),
        };
      });
    };
    return {
      slug,
      name: stringField(object, "name", "component"),
      description: stringField(object, "description", "component"),
      props: rows("props"),
      css: rows("css"),
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

function buildManifest(analysis: SourceAnalysis) {
  const docs = readComponentDocs();
  const missingSource = docs.find(({ slug }) => !(slug in analysis.components));
  if (missingSource) throw new Error(`manifest: src/${missingSource.slug}.docs.tsx has no src/${missingSource.slug}.tsx`);

  const pkg = JSON.parse(readText("package.json")) as { name: string; version: string; description?: string };
  const themes = [
    ...readText("docs/index.html").matchAll(
      /<link\b[^>]*href="[^"]*root\.([a-z0-9-]+)\.css"[^>]*data-theme-name="([^"]+)"[^>]*>/g,
    ),
  ].map((match) => ({ name: match[2], css: `sheerly/lib/root.${match[1]}.css` }));
  const tokens = [
    ...new Set(
      [...readText("src/root.css").replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/^\s*(--sheerly-[\w-]+)\s*:/gm)].map(
        (match) => match[1],
      ),
    ),
  ].sort();
  const components = docs.map(({ slug, name, description, props, css }) => {
    const source = analysis.components[slug]!;
    return {
      slug,
      name,
      description,
      stylesheet: `sheerly/lib/${slug}.css`,
      usage: leadingComment(readText(`src/${slug}.css`)),
      props,
      css,
      wrappers: source.wrappers,
      types: source.types,
    };
  });
  const cssHooks = [
    ...new Set(
      components.flatMap(({ css }) => css.map(({ name }) => name)).filter((name) => name.startsWith("--sheerly-")),
    ),
  ].sort();

  return {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    imports: {
      wrappers: "sheerly",
      css: "sheerly/lib/index.css",
      tokens: "sheerly/lib/root.css",
      componentCss: "sheerly/lib/{component}.css",
      themeCss: "sheerly/lib/root.{theme}.css",
    },
    pages: {
      docs: "./docs/",
      tokens: "./style.html",
      showcase: "./show-case.html",
    },
    themes,
    tokens,
    cssHooks,
    components,
  };
}

function docsManifestPlugin(manifest: ReturnType<typeof buildManifest>): Plugin {
  const json = `${JSON.stringify(manifest, null, 2)}\n`;
  return {
    name: "sheerly-docs-manifest",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "manifest.json", source: json });
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if ((request.url ?? "").split("?")[0] !== "/manifest.json") return next();
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.end(json);
      });
    },
  };
}

function restartOnSourceChange(): Plugin {
  return {
    name: "sheerly-snippet-props",
    async handleHotUpdate({ file, server }) {
      if (file.startsWith(srcDir + "/") && /\.tsx?$/.test(file)) {
        await server.restart();
        return [];
      }
    },
  };
}

const analysis = analyzeSource();
const manifest = buildManifest(analysis);

const input = globSync("**/*.html", { cwd: root, exclude: ["node_modules/**", "dist/**"] }).reduce(
  (acc, file) => {
    acc[file.replace(/\.html$/, "")] = resolve(root, file);
    return acc;
  },
  {} as Record<string, string>,
);

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), restartOnSourceChange(), docsManifestPlugin(manifest)],
  define: { __SHEERLY_SNIPPET_PROPS__: JSON.stringify(analysis.props) },
  build: {
    // External CSS files, not inlined data: URLs — show-case.html and docs toggle theme stylesheets via `disabled`.
    assetsInlineLimit: (filePath) => (filePath.endsWith(".css") ? false : undefined),
    rollupOptions: {
      input,
    },
  },
});
