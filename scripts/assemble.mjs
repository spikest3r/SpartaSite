// Copies the publishable site files into dist/ (what the old GitHub Pages workflow did).
import { cpSync, rmSync, mkdirSync, existsSync } from "node:fs";

const files = [
  "index.html", "404.html", "about", "history", "outreach", "sponsors", "join", "software", "purchase",
  "css", "js", "fonts", "img", "robots.txt", "sitemap.xml", "manifest.json", "favicon.ico",
];

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const f of files) {
  if (!existsSync(f)) throw new Error(`missing ${f}`);
  cpSync(f, `dist/${f}`, { recursive: true });
}
console.log(`assembled ${files.length} entries into dist/`);
