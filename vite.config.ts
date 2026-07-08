import { resolve } from "node:path";
import { globSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const input = globSync("**/*.html", { cwd: __dirname, exclude: ["node_modules/**", "dist/**"] }).reduce(
  (acc, file) => {
    acc[file.replace(/\.html$/, "")] = resolve(__dirname, file);
    return acc;
  },
  {} as Record<string, string>,
);

// https://vite.dev/config/
export default defineConfig({
  root: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input,
    },
  },
});
