// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  base: "/remove-some-insurance-form/",
  build: { outDir: "docs" },     // <- put build into /docs
});
