import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { devMarkdownPlugin } from "./scripts/shell/dev-markdown-plugin.mjs";

const APP_VERSION = JSON.parse(
  readFileSync(
    fileURLToPath(new URL("./package.json", import.meta.url)),
    "utf8",
  ),
).version as string;

const docsAppVue = fileURLToPath(new URL("./src/App.vue", import.meta.url));

// Local-only: same-origin proxy to the agentation-mcp server so the embedded
// Agentation toolbar on localhost dev/preview pages avoids CORS (the MCP
// server only allows origins listed in AGENTATION_CORS_ORIGINS).
const agentationProxy = {
  "/agentation": {
    target: "http://localhost:4747",
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/agentation/, ""),
    ws: true,
  },
};

/**
 * Vite's dep scanner (`extractImportPaths`) regex-lifts `import '…'` lines
 * out of `<script lang="ts">`, including ones that only live inside
 * template-literal guide snippets. During `options.scan` only, map `./App.vue`
 * snippet false-positives to the real app shell.
 */
function stubSnippetAppVueDuringDepScan(): Plugin {
  return {
    name: "vd3-docs-template:stub-snippet-app-vue-during-dep-scan",
    enforce: "pre",
    resolveId(id, _importer, options) {
      if (!options?.scan) return;
      if (id === "./App.vue") return docsAppVue;
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [stubSnippetAppVueDuringDepScan(), devMarkdownPlugin(), vue()],
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
  },
  resolve: {
    alias: [
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
    dedupe: ["vue", "pinia", "@vanduo-oss/vd3"],
  },
  optimizeDeps: {
    entries: ["index.html"],
    exclude: ["@vanduo-oss/vd3"],
    include: ["fuse.js"],
  },
  server: {
    proxy: agentationProxy,
  },
  preview: {
    proxy: agentationProxy,
  },
  ssr: {
    // SSG must transform @vanduo-oss/vd3 .vue components during prerender.
    noExternal: ["@vanduo-oss/vd3", "vite-ssg"],
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
  },
});
