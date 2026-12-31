/**
 * Text and data a page was finished with when the site was built (scripts/prerender.mjs), keyed by the address it
 * would otherwise be fetched from. Pages use it for their first render, so nothing flashes to "Loading...".
 * Returns null when someone got to the page by clicking around the site; the page then fetches as usual.
 */
type Store = Record<string, unknown>;

const readPage = (): Store => {
  if (typeof document === "undefined") return {};
  try {
    return JSON.parse(document.getElementById("page-data")?.textContent || "{}");
  } catch {
    return {};
  }
};

let store: Store = readPage();

export const setPageData = (data: Store) => {
  store = data;
};

export const pageData = <T,>(url: string): T | null => (store[url] as T | undefined) ?? null;
