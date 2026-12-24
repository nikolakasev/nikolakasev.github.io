import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://algohusky.com",
  output: "static",
  vite: { server: { watch: { usePolling: true, interval: 500 } } },
  devToolbar: { enabled: false },
});
