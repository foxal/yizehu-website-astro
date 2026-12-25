import { defineConfig } from "astro/config";
export default defineConfig({
  site: "https://www.yizehu.com",
  output: "static",
  trailingSlash: "ignore",
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
});
