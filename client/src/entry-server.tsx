import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { takePageMeta } from "./hooks/usePageMeta";
import { setPageData } from "./lib/pageData";

/** Used only while building (scripts/prerender.mjs): one page as finished HTML, with its own title and description. */
export function renderPage(path: string, data: Record<string, unknown>) {
  setPageData(data);
  const html = renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>,
  );
  return { html, meta: takePageMeta() };
}
