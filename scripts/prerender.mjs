import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { productCategories } from "../src/data/catalog.js";
import { serviceMeta } from "../src/data/services.js";
import { newsArticles } from "../src/data/articles.js";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const { render } = await import(
  pathToFileURL(path.join(root, "dist-server", "entry-server.js")).href
);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");

function headBlock(h) {
  const tags = [
    `<meta name="robots" content="${h.noIndex ? "noindex,nofollow" : "index,follow"}" />`,
    h.url && `<link rel="canonical" href="${esc(h.url)}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:type" content="${esc(h.ogType || "website")}" />`,
    `<meta property="og:site_name" content="XRX Technologies" />`,
    `<meta property="og:locale" content="en_KE" />`,
    `<meta property="og:image" content="${esc(h.image)}" />`,
    `<meta property="og:image:width" content="424" />`,
    `<meta property="og:image:height" content="236" />`,
    `<meta property="og:image:alt" content="${esc(h.imageAlt || "XRX Technologies logo")}" />`,
    h.url && `<meta property="og:url" content="${esc(h.url)}" />`,
    `<meta name="twitter:image" content="${esc(h.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    h.jsonLd &&
      `<script type="application/ld+json" data-xrx-jsonld>${JSON.stringify(h.jsonLd).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean);
  return tags.join("\n    ");
}

function page(url) {
  const { html, head } = render(url);
  if (!head) throw new Error(`No <Seo> found for ${url}`);
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>`)
    .replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${esc(head.description)}" />`,
    )
    .replace("</head>", `    ${headBlock(head)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return { out, head };
}

const routes = [
  "/",
  "/about",
  "/support",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/news",
  "/careers",
  "/products",
  "/services",
];
for (const [cat, data] of Object.entries(productCategories)) {
  routes.push(`/products/${cat}`);
  for (const item of data.items) routes.push(`/products/${cat}/${item.slug}`);
}
for (const slug of Object.keys(serviceMeta)) routes.push(`/services/${slug}`);
for (const article of newsArticles) {
  const [year, month, day] = article.date.split("-");
  routes.push(`/${year}/${month}/${day}/${article.slug}`);
}

const indexable = [];
/* -copy articles keep a prerendered page (with a canonical tag
   pointing at the original) but stay out of the sitemap */
const canonicalized = new Set(
  newsArticles
    .filter((a) => a.canonicalOf)
    .map((a) => {
      const [year, month, day] = a.date.split("-");
      return `/${year}/${month}/${day}/${a.slug}`;
    }),
);
for (const route of routes) {
  const { out, head } = page(route);
  const file =
    route === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, route, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  if (!head.noIndex && !canonicalized.has(route)) indexable.push(head.url);
}

fs.writeFileSync(path.join(dist, "404.html"), page("/page-not-found").out);

fs.copyFileSync(path.join(root, ".htaccess"), path.join(dist, ".htaccess"));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexable
      .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
      .join("\n") +
    `\n</urlset>\n`,
);
console.log(
  `Prerendered ${routes.length} pages, ${indexable.length} in sitemap.xml`,
);
