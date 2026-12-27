// Static site build: node build.mjs  ->  writes HTML into ./site
import fs from "node:fs/promises";
import path from "node:path";
import { homePage } from "./src/home.mjs";
import * as P from "./src/pages.mjs";
import { PRODUCTS, CATEGORIES, VIDEOS, SHOP, fmtPrice } from "./src/data.mjs";
import { topoSVG } from "./src/topo.mjs";

const OUT = path.resolve("site");

// Uzbek typography: o'/g' -> oʻ/gʻ (U+02BB), other in-word apostrophes -> ’ (U+2019).
export const uz = (s) =>
  s.replace(/([oOgG])'/g, "$1ʻ").replace(/([A-Za-zʻ])'(?=[A-Za-z])/g, "$1’");

// Apply to text + attributes only, never inside <script>/<style>
const typeset = (html) =>
  html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/g)
    .map((part, i) => (i % 2 ? part : uz(part))).join("");

const pages = {
  "index.html": homePage(),
  "katalog.html": P.catalogPage(),
  "savat.html": P.cartPage(),
  "about.html": P.aboutPage(),
  "yetkazib-berish.html": P.deliveryPage(),
  "kafolat.html": P.warrantyPage(),
  "faq.html": P.faqPage(),
  "blog.html": P.blogPage(),
  "blog-maqola.html": P.articlePage(),
  "kontaktlar.html": P.contactsPage(),
  "sevimlilar.html": P.favoritesPage(),
  "profil.html": P.profilePage(),
  "oferta.html": P.offerPage(),
  "404.html": P.notFoundPage(),
};
for (const p of PRODUCTS) pages[`product-${p.slug}.html`] = P.productPage(p);

await fs.mkdir(path.join(OUT, "assets/js"), { recursive: true });
await fs.mkdir(path.join(OUT, "images"), { recursive: true });
await fs.mkdir(path.join(OUT, "assets/img"), { recursive: true });
await fs.writeFile(path.join(OUT, "assets/img/topo.svg"), topoSVG());
await fs.writeFile(path.join(OUT, "assets/img/topo-light.svg"), topoSVG({ stroke: "#D6D0C5", seed: 23 }));
for (const [file, html] of Object.entries(pages)) await fs.writeFile(path.join(OUT, file), typeset(html));

// Runtime data for cart, favorites and search (same source as the HTML)
const runtime = {
  shop: { phone: SHOP.phone, instagram: SHOP.instagram },
  products: PRODUCTS.map((p) => ({ id: p.id, slug: p.slug, name: uz(p.name), price: p.price, priceText: uz(fmtPrice(p.price)), cat: p.cat, img: `images/product-${p.id}.webp`, catName: uz(CATEGORIES.find((c) => c.id === p.cat).name), icon: CATEGORIES.find((c) => c.id === p.cat).icon })),
  categories: CATEGORIES.map((c) => ({ id: c.id, name: uz(c.name) })),
  videos: VIDEOS.map((v) => ({ id: v.id, title: uz(v.title) })),
};
await fs.writeFile(path.join(OUT, "assets/js/data.js"), `window.PIKNIC=${JSON.stringify(runtime)};\n`);

// Static-link check: every local href/src must exist
const files = new Set(Object.keys(pages));
let bad = 0;
for (const [file, html] of Object.entries(pages)) {
  for (const m of html.matchAll(/href="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const h = m[1];
    if (/^(https?:|tel:|mailto:|data:)/.test(h)) continue;
    if (h.endsWith(".html") && !files.has(h)) { console.warn(`dead link in ${file}: ${h}`); bad++; }
  }
}
console.log(`built ${files.size} pages${bad ? `, ${bad} dead links` : ", no dead links"}`);
