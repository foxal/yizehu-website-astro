import { defineConfig } from "astro/config";
import { base, origin } from "./config/deployment.mjs";
export default defineConfig({
  site: origin,
  base: base || "/",
  output: "static",
  trailingSlash: "ignore",
  markdown: { syntaxHighlight: false },
  devToolbar: { enabled: false },
});
