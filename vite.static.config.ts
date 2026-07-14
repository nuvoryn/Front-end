// Static SPA build config — used for `npm run build:static`
// This bypasses TanStack Start's SSR/Nitro pipeline and builds a plain
// Vite SPA using src/client.tsx as the entry point. The result is a
// standard dist/index.html + dist/assets/ bundle that can be hosted on
// any static hosting (Netlify, Vercel static, GitHub Pages, etc.)
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "index.static.html"),
    },
  },
});
