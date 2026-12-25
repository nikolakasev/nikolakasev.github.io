import { defineConfig } from "astro/config";
import { origin } from "./site.config.ts";

export default defineConfig({
  site: origin,
  srcDir: "./site",
  cacheDir: "./node_modules/.astro-public",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  vite: { server: { watch: { usePolling: true, interval: 500 } } },
});
