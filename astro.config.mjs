import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://embra.js.org",
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
});
