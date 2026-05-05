import { useEffect } from "react";

const SITE_URL = "https://www.botjourney.ai";
const DEFAULT_IMAGE = `${SITE_URL}/opengraph.jpg`;

interface PageSEOProps {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
}

function setMetaContent(selector: string, value: string): () => void {
  const el = document.querySelector(selector);
  if (!el) return () => {};
  const prev = el.getAttribute("content") ?? "";
  el.setAttribute("content", value);
  return () => el.setAttribute("content", prev);
}

export function PageSEO({ title, description, canonical, ogImage }: PageSEOProps) {
  useEffect(() => {
    const url = `${SITE_URL}${canonical}`;
    const image = ogImage ?? DEFAULT_IMAGE;

    const prevTitle = document.title;
    document.title = title;

    const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const prevCanonical = canonicalEl?.getAttribute("href") ?? "";
    if (canonicalEl) canonicalEl.setAttribute("href", url);

    const restores = [
      setMetaContent('meta[name="description"]', description),
      setMetaContent('meta[property="og:title"]', title),
      setMetaContent('meta[property="og:description"]', description),
      setMetaContent('meta[property="og:url"]', url),
      setMetaContent('meta[property="og:image"]', image),
      setMetaContent('meta[property="og:image:alt"]', `${title} — BotJourney`),
      setMetaContent('meta[name="twitter:title"]', title),
      setMetaContent('meta[name="twitter:description"]', description),
      setMetaContent('meta[name="twitter:image"]', image),
    ];

    return () => {
      document.title = prevTitle;
      if (canonicalEl) canonicalEl.setAttribute("href", prevCanonical);
      restores.forEach((fn) => fn());
    };
  }, [title, description, canonical, ogImage]);

  return null;
}
