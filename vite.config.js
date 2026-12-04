import { defineConfig } from "vite";
import { renderPageHtml } from "./src/render.js";

function prerenderPlugin() {
  return {
    name: "prerender-portfolio",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace('<div id="app"></div>', `<div id="app">${renderPageHtml()}</div>`);
    },
  };
}

export default defineConfig({
  base: "/Nimsara-Piumal/",
  plugins: [prerenderPlugin()],
});
