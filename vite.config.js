import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages can't send security headers, so the built page carries its own
// policy. Only the build gets it: the dev server needs inline scripts.
const contentPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const addContentPolicy = {
  name: "add-content-policy",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: { "http-equiv": "Content-Security-Policy", content: contentPolicy },
      injectTo: "head-prepend",
    },
  ],
};

export default defineConfig({
  plugins: [react(), addContentPolicy],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          charts: ["chart.js/auto"],
          statistics: ["jstat", "ml-levenberg-marquardt", "simple-statistics"],
        },
      },
    },
  },
});
