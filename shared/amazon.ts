// Amazon links that support Vonguul, for the website's /support tools (the Amazon search there is a plain form
// to https://www.amazon.com/s with k=<words> and tag=AMAZON_TAG, in client/src/components/AmazonTools.tsx).
// The link rules match the Discord /amazon command in api/discord.ts (toVonguulAmazonLink): keep the two in step.
// Product links are rebuilt from the product code alone, so any other tracking or affiliate tag in a pasted link
// is dropped. Nothing here contacts Amazon: it all runs in the visitor's browser.
export const AMAZON_TAG = "vonguul-20";
export const AMAZON_DISCLOSURE = "As an Amazon Associate, Vonguul earns from qualifying purchases. It costs you nothing extra.";
export const AMAZON_HOME = `https://www.amazon.com/?tag=${AMAZON_TAG}`;

const AMAZON_HOST = /^(?:www\.|smile\.|m\.)?amazon\.com$/i;
const SHORT_HOST = /^(?:a\.co|amzn\.to|amzn\.com|amzn\.eu)$/i;
const OTHER_AMAZON = /^(?:www\.)?amazon\.(?:co\.[a-z]{2}|com\.[a-z]{2}|[a-z]{2,3})$/i;
const PRODUCT_PATH = /\/(?:dp|gp\/product|gp\/aw\/d|exec\/obidos\/asin|o\/asin|d)\/([a-z0-9]{10})(?=[/?#]|$)/i;

export type AmazonProblem = "empty" | "invalid" | "short" | "other-country" | "not-amazon" | "not-product";
export type AmazonResult = { ok: true; url: string; asin: string } | { ok: false; reason: AmazonProblem };

export const AMAZON_PROBLEM: Record<AmazonProblem, string> = {
  empty: "Paste an amazon.com product link first.",
  invalid: "Paste a full amazon.com product link, starting with https://. To look for something, use Search Amazon.",
  short:
    "Short links (a.co, amzn.to) can't be converted. Open the link, copy the full amazon.com address from your browser's address bar, and try again.",
  "other-country": "Only amazon.com (US) links can be converted.",
  "not-amazon": "That isn't an Amazon link. Paste an amazon.com product link.",
  "not-product": "That isn't a product page. Open the product itself, copy its link, and try again.",
};

export function toVonguulAmazonLink(raw: string): AmazonResult {
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    return { ok: false, reason: "invalid" };
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return { ok: false, reason: "invalid" };
  const host = u.hostname;
  if (SHORT_HOST.test(host)) return { ok: false, reason: "short" };
  if (!AMAZON_HOST.test(host)) return { ok: false, reason: OTHER_AMAZON.test(host) ? "other-country" : "not-amazon" };
  const m = u.pathname.match(PRODUCT_PATH);
  if (!m) return { ok: false, reason: "not-product" };
  const asin = m[1].toUpperCase();
  return { ok: true, asin, url: `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}` };
}

// Pasted text from a share sheet often wraps the link in words ("Check this out https://..."):
// convert the first Amazon link found, or report the problem with the first link if none convert.
export function convertPasted(text: string): AmazonResult {
  const links = (text.match(/https?:\/\/[^\s<>]+/gi) ?? []).map((l) => l.replace(/[)\].,!?'"]+$/, ""));
  if (links.length === 0) return text.trim() ? toVonguulAmazonLink(text) : { ok: false, reason: "empty" };
  const results = links.map(toVonguulAmazonLink);
  return results.find((r) => r.ok) ?? results[0];
}
