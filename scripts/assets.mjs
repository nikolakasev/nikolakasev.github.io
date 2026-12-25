import { copyFileSync } from "node:fs";
// Keep previously shared public assets while excluding untracked design files.
for (const file of [
  "demo.mp4",
  "style.css",
  "favicon.ico",
  "favicon-96x96.png",
  "images/Perfetti_Van_Melle_logo.png",
  "images/Rabobank-text-logo.avif",
  "images/algohusky-ai-agents-og.png",
  "images/estivant-logo.png",
  "images/ing-logo.png",
  "images/kpn-logo.svg",
])
  copyFileSync(file, "dist/" + file);
