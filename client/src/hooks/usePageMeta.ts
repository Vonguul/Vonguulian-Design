import { useEffect } from "react";
import { useLocation } from "wouter";

interface PageMetaOptions {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const pageUrl = (path: string) =>
  `https://vonguul.com${path === "/" || path === "/join" ? "/" : path.replace(/\/+$/, "")}`;

// While the site is being built there is no document, so the page's details are handed to scripts/prerender.mjs instead.
let built: (PageMetaOptions & { url: string }) | null = null;
export const takePageMeta = () => {
  const meta = built;
  built = null;
  return meta;
};

export function usePageMeta({
  title,
  description,
  ogTitle,
  ogDescription,
}: PageMetaOptions) {
  const [path] = useLocation();
  if (import.meta.env.SSR) built = { title, description, ogTitle, ogDescription, url: pageUrl(path) };

  // Each page tells search engines its own address (index.html is shared, so it can't)
  useEffect(() => {
    const url = pageUrl(path);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
  }, [path]);

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update meta description
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute("content", description);
    }

    // Update OG title
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute("content", ogTitle || title);
    }

    // Update OG description
    const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionMeta) {
      ogDescriptionMeta.setAttribute("content", ogDescription || description);
    }
  }, [title, description, ogTitle, ogDescription]);
}
