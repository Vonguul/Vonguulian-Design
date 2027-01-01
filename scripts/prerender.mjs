/**
 * Runs after `vite build`. Gives every address in the sitemap (plus the few pages below) its own finished HTML file, with its
 * own title, description, link preview text and picture, and canonical address, and the page's text already in it. Before this, every
 * address first loaded as the same empty page called "Vonguul - A Community of Progress", so Google and link previews
 * saw that title everywhere. In the browser, React still draws the page as before.
 *
 * shell.html is the empty page. Vercel serves it for any address without its own file (vercel.json), such as
 * /transmissions/<issue>.
 *
 * The build stops if a page has no title of its own, two pages share one, or a page's text is missing.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "dist/public");
const ssr = path.join(root, "dist/ssr");
const NOT_IN_SITEMAP = ["/join", "/welcome", "/zone", "/privacy", "/education", "/catalog"];

await build({
  configFile: path.join(root, "vite.config.ts"),
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: ssr, copyPublicDir: false, emptyOutDir: true },
});
const { renderPage, calendarFiles } = await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

const shellFile = path.join(out, "shell.html");
if (!fs.existsSync(shellFile)) fs.copyFileSync(path.join(out, "index.html"), shellFile); // vite empties the folder on each build
const shell = fs.readFileSync(shellFile, "utf8");
const sitemap = fs.readFileSync(path.join(out, "sitemap.xml"), "utf8");
const articles = fs.readdirSync(path.join(out, "articles")).map((f) => `/resources/${f.replace(/\.md$/, "")}`);
const inSitemap = [...sitemap.matchAll(/<loc>https:\/\/vonguul\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const pages = [...new Set([...inSitemap, ...articles, ...NOT_IN_SITEMAP])];

/** The files a page would otherwise fetch after it opens. */
function dataFor(page) {
  const [, section, name] = page.split("/");
  const files = {
    gates: `/data/gates/${name ?? "index"}.json`,
    channels: `/data/channels/${name ?? "index"}.json`,
    ideas: name && `/ideas/${name}.md`,
    guides: name && `/guides/${name}.md`,
    resources: name && `/articles/${name}.md`,
    "starting-point": "/guides/starting-point.md",
  };
  const file = files[section];
  if (!file) return {};
  const text = fs.readFileSync(path.join(out, file), "utf8");
  return { [file]: file.endsWith(".json") ? JSON.parse(text) : text };
}

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function put(html, pattern, value) {
  const found = html.match(new RegExp(pattern, "g"));
  if (found?.length !== 1) throw new Error(`index.html: expected one ${pattern}, found ${found?.length ?? 0}`);
  return html.replace(pattern, () => value);
}

const titles = new Map();
const noPicture = [];
for (const page of pages) {
  const data = dataFor(page);
  const { html, meta } = renderPage(page, data);
  if (!meta?.title || !meta.description) throw new Error(`${page}: no title or description`);
  // /transmissions stays on "Loading": its list comes from the newsletter service when the page opens.
  if (/not found/i.test(meta.title) || (/Loading/.test(html) && page !== "/transmissions")) throw new Error(`${page}: its text is missing`);
  if (titles.has(meta.title) && page !== "/join") throw new Error(`${page} has the same title as ${titles.get(meta.title)}`);
  titles.set(meta.title, page);

  let doc = shell;
  doc = put(doc, /<title>[^<]*<\/title>/, `<title>${attr(meta.title)}</title>\n    <link rel="canonical" href="${meta.url}" />`);
  doc = put(doc, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${attr(meta.description)}" />`);
  doc = put(doc, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${meta.url}" />`);
  doc = put(doc, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${attr(meta.ogTitle || meta.title)}" />`);
  doc = put(doc, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/, `<meta property="og:description" content="${attr(meta.ogDescription || meta.description)}" />`);
  const picture = `/og/${page.slice(1).replace(/\//g, "_") || "home"}.jpg`;
  if (fs.existsSync(path.join(out, picture))) doc = put(doc, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="https://vonguul.com${picture}" />`);
  else noPicture.push(page); // it keeps the home page's picture from index.html
  const saved = Object.keys(data).length
    ? `\n    <script type="application/json" id="page-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`
    : "";
  doc = put(doc, /<div id="root"><\/div>/, `<div id="root">${html}</div>${saved}`);

  const file = page === "/" ? path.join(out, "index.html") : path.join(out, page, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, doc);
}
// A calendar file for each live Q&A in client/src/lib/liveQa.ts, for the "Add to calendar" button.
for (const [file, text] of calendarFiles()) {
  fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
  fs.writeFileSync(path.join(out, file), text);
}
fs.rmSync(ssr, { recursive: true, force: true });
console.log(`prerender: ${pages.length} pages finished`);
if (noPicture.length) console.log(`No link picture yet (python scripts/link-pictures.py draws it): ${noPicture.join(", ")}`);
