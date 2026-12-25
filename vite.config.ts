import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative URLs, so the build works at a domain root and under a subpath (GitHub Pages).
  base: "./",
  plugins: [react(), tailwindcss()],
});
