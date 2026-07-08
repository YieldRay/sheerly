import { resolve } from "node:path";
import { globSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "unplugin-dts/vite";

// One lib entry per CSS file in src/ (root.css, index.css barrel, and every
// component stylesheet) so each emits its own file to ./dist.
const cssEntries = globSync("*.css", { cwd: resolve(__dirname, "src") }).reduce(
  (acc, file) => {
    acc[file] = resolve(__dirname, "src", file);
    return acc;
  },
  {} as Record<string, string>,
);

// Library build: emits the optional React wrappers + every CSS file to ./dist.
// https://vite.dev/config/build-options.html#build-lib
export default defineConfig({
  plugins: [
    react(),
    dts({
      include: ["src"],
      tsconfigPath: resolve(__dirname, "tsconfig.app.json"),
    }),
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssMinify: true,
    // lib mode defaults cssCodeSplit off; turn it on so each CSS entry is
    // emitted as its own file.
    cssCodeSplit: true,
    lib: {
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        ...cssEntries,
      },
      formats: ["es"],
    },
    rollupOptions: {
      // Don't bundle peer deps into the library output.
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        assetFileNames: "[name][extname]",
        entryFileNames: "[name].js",
      },
    },
  },
});
