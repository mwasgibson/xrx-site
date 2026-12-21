import { useEffect } from "react";

const SITE = "XRX Technologies";
const ORIGIN = "https://www.xrxtechnologies.co.ke";
const DEFAULT_IMAGE = `${ORIGIN}/images/xrx-logo.png`;
const DEFAULT_IMAGE_ALT = "XRX Technologies logo";
const DEFAULT_DESCRIPTION =
  "Xerox printers, genuine toners, document management, E-Signature and IT support from Westlands, Nairobi.";

export function canonicalUrl(path = "") {
  if (!path) return "";
  return path === "/" ? `${ORIGIN}/` : `${ORIGIN}${path.replace(/\/+$/, "")}/`;
}

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "",
  noIndex = false,
  jsonLd = null,
  plainTitle = false,
  ogType = "website",
  canonicalPath = null,
}) {
  const fullTitle = title
    ? plainTitle || title.includes("XRX")
      ? title
      : `${title} | ${SITE}`
    : `${SITE} | Smart Solutions. Focused Expertise.`;
  const url = canonicalUrl(canonicalPath || path);

  if (typeof document === "undefined") {
    globalThis.__XRX_HEAD__ = {
      title: fullTitle,
      description,
      url,
      path,
      noIndex,
      jsonLd,
      image: DEFAULT_IMAGE,
      imageAlt: DEFAULT_IMAGE_ALT,
      ogType,
    };
  }

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:site_name", SITE);
    setMeta("property", "og:locale", "en_KE");
    setMeta("property", "og:image", DEFAULT_IMAGE);
    setMeta("property", "og:image:width", "424");
    setMeta("property", "og:image:height", "236");
    setMeta("property", "og:image:alt", DEFAULT_IMAGE_ALT);
    setMeta("name", "twitter:image", DEFAULT_IMAGE);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "robots", noIndex ? "noindex,nofollow" : "index,follow");

    if (url) {
      setMeta("property", "og:url", url);
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", url);
    }

    let ld = document.head.querySelector("script[data-xrx-jsonld]");
    if (jsonLd) {
      if (!ld) {
        ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.setAttribute("data-xrx-jsonld", "");
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(jsonLd);
    } else if (ld) {
      ld.remove();
    }
  }, [fullTitle, description, url, noIndex, jsonLd, ogType]);

  return null;
}
