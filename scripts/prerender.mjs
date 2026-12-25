// Renders the React app into dist/index.html, so the content can be read
// without JavaScript (search engines, link previews). Runs as part of `npm run build`.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const page = fileURLToPath(new URL("../dist/index.html", import.meta.url));
const serverBuild = new URL("../dist-ssr/", import.meta.url);

const { render } = await import(new URL("entry-server.js", serverBuild).href);

const template = await readFile(page, "utf8");
if (!template.includes("<!--app-->")) {
  throw new Error("index.html is missing the <!--app--> placeholder");
}

// A function, so that "$" in the content is not treated as a replacement pattern.
await writeFile(
  page,
  template.replace("<!--app-->", () => render()),
);
await rm(serverBuild, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
