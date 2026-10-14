import { resolve } from "node:path";
import { globSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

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
  plugins: [react(), tailwindcss()],
  build: {
    // External CSS files, not inlined data: URLs — show-case.html and docs toggle theme stylesheets via `disabled`.
    assetsInlineLimit: (filePath) => (filePath.endsWith(".css") ? false : undefined),
    rollupOptions: {
      input,
    },
  },
});
