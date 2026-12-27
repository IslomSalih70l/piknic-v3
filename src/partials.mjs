import { SHOP, CATEGORIES, PRODUCTS, PAYMENTS, fmtPrice, catById } from "./data.mjs";

/* ---------- Ridgeline: the one drawing used everywhere ---------- */
export const RIDGE_D = "M0 96 L70 90 L140 72 L196 80 L262 48 L318 60 L372 30 L428 54 L470 45 L540 76 L612 63 L684 86 L758 57 L812 24 L852 38 L902 14 L962 50 L1012 41 L1082 72 L1150 59 L1212 78 L1272 50 L1332 65 L1392 53 L1440 64";
export const ridge = (cls = "", extra = "") =>
  `<svg class="ridge ${cls}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false" ${extra}><path d="${RIDGE_D}" vector-effect="non-scaling-stroke"/></svg>`;
export const divider = (cls = "") => `<div class="divider ${cls}" aria-hidden="true"><svg class="ridge" viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false"><path class="divider__fill" d="${RIDGE_D} V120 H0 Z"/><path d="${RIDGE_D}" vector-effect="non-scaling-stroke"/></svg></div>`;

/* ---------- Icons: one line set, 24px grid, 1.6 stroke ---------- */
const P = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20Z"/>',
  cart: '<path d="M3.5 4.5h2.2l2.1 10.2h10.4l1.9-7.2H7"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  phone: '<path d="M6.6 3.8 9.3 4l1.3 3.9-1.9 1.4a11 11 0 0 0 6 6l1.4-1.9 3.9 1.3.2 2.7a1.8 1.8 0 0 1-1.9 1.9C10.6 18.9 5.1 13.4 4.7 5.7a1.8 1.8 0 0 1 1.9-1.9Z"/>',
  arrow: '<path d="M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5"/>',
  arrowUR: '<path d="M7 17 17 7M9 7h8v8"/>',
  up: '<path d="M12 19.5v-15M6.5 10 12 4.5l5.5 5.5"/>',
  play: '<path d="M8.5 5.8v12.4a.6.6 0 0 0 .9.5l9.6-6.2a.6.6 0 0 0 0-1L9.4 5.3a.6.6 0 0 0-.9.5Z"/>',
  star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6Z"/>',
  truck: '<path d="M3 6.5h10.5v9H3zM13.5 9.5h4l3 3.2v2.8h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/>',
  wallet: '<rect x="3.5" y="6" width="17" height="12.5" rx="2"/><path d="M3.5 10h17M15.5 14.3h2"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10.5 5-3v9l-5-3"/>',
  shield: '<path d="M12 3.5 5 6v5.6c0 4.3 3 7.6 7 8.9 4-1.3 7-4.6 7-8.9V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  tag: '<path d="M3.8 12.2V4.5a.7.7 0 0 1 .7-.7h7.7l8 8a1 1 0 0 1 0 1.4l-6.3 6.3a1 1 0 0 1-1.4 0Z"/><circle cx="8.3" cy="8.3" r="1.4"/>',
  tent: '<path d="M2.5 19.5h19M12 4.5 3.8 19.5M12 4.5l8.2 15M12 4.5v-1M12 12.5l-3.2 7M12 12.5l3.2 7"/>',
  flame: '<path d="M12 21c3.6 0 6-2.4 6-5.8 0-3.9-3.3-6-4.4-9.7-2.6 1.6-3.4 4-3.2 6-1-.5-1.7-1.5-1.9-2.7C6.9 10.4 6 12.6 6 15.2 6 18.6 8.4 21 12 21Z"/><path d="M12 21c-1.5 0-2.6-1-2.6-2.6 0-1.7 1.6-2.6 2.6-4.2 1 1.6 2.6 2.5 2.6 4.2 0 1.6-1.1 2.6-2.6 2.6Z"/>',
  bolt: '<path d="M13 2.8 5.5 13.5h5.8L10.7 21l7.8-10.8h-5.8Z"/>',
  chair: '<path d="M6.5 4.5h11l-1.2 7.5H7.7Z"/><path d="M5 12h14M7 12l-2 8.5M17 12l2 8.5M8 16.5h8"/>',
  mug: '<path d="M4.5 8h11v8.2a3.3 3.3 0 0 1-3.3 3.3H7.8a3.3 3.3 0 0 1-3.3-3.3Z"/><path d="M15.5 10h1.7a2.3 2.3 0 0 1 0 4.6h-1.7M8 3.5c-.8 1 .8 1.8 0 2.8M11.5 3.5c-.8 1 .8 1.8 0 2.8"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
  telegram: '<path d="M20.5 4.5 3.3 11.2c-.7.3-.7 1.2 0 1.5l4.2 1.4 1.6 5c.2.6 1 .8 1.4.3l2.3-2.4 4.3 3.2c.5.4 1.3.1 1.4-.6l2.9-13.2c.2-.7-.5-1.2-1-.9Z"/><path d="m7.5 14.1 9-6.1-6.6 7.4"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>',
  youtube: '<rect x="2.8" y="5.5" width="18.4" height="13" rx="4"/><path d="m10.3 9.4 4.4 2.6-4.4 2.6Z"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4Z"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  user: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-3.7 3.8-6 7.5-6s6.7 2.3 7.5 6"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chevron: '<path d="m6 9.5 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  care: '<path d="M3.5 13.5h3l3.5 3h4.2a1.3 1.3 0 0 0 0-2.6H11"/><path d="m14 15.5 4.6-2.4a1.4 1.4 0 0 1 1.6 2.2L15.5 20H9l-2.5-2"/><path d="M15 9.6s-3.4-2-3.4-4.5a1.9 1.9 0 0 1 3.4-1.1 1.9 1.9 0 0 1 3.4 1.1c0 2.5-3.4 4.5-3.4 4.5Z"/>',
  chat: '<path d="M4.5 18.5V6.8a2.3 2.3 0 0 1 2.3-2.3h10.4a2.3 2.3 0 0 1 2.3 2.3v7a2.3 2.3 0 0 1-2.3 2.3H8.5Z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>',
  store: '<path d="M4 9.5 5.5 4.5h13L20 9.5M4 9.5h16M4 9.5c0 1.5 1.2 2.5 2.7 2.5S9.3 11 9.3 9.5c0 1.5 1.2 2.5 2.7 2.5s2.7-1 2.7-2.5c0 1.5 1.2 2.5 2.6 2.5S20 11 20 9.5M5.5 12v7.5h13V12M10 19.5V15h4v4.5"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.7v.1"/>',
  filter: '<path d="M4 6.5h16M7 12h10M10 17.5h4"/>',
  trash: '<path d="M5 7h14M10 7V4.8h4V7M6.5 7l.9 12.2h9.2L17.5 7"/>',
};
export const icon = (name, cls = "") =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[name] || ""}</svg>`;

/* ---------- Small signature pieces ---------- */
// mono label with the orange dash above it
export const lbl = (t, cls = "") => `<p class="lbl ${cls}">${t}</p>`;
// crosshair marker (map "+")
export const cross = (cls = "") => `<i class="cross ${cls}" aria-hidden="true"></i>`;

/* ---------- Image slot: finished composition + real photo on top once it exists ---------- */
// kind: photo (scene, shown black-and-white) | product (colour on paper)
export function art({ name, tone = "photo", alt = "", icon: ic = "", ratio = "4/5", w = 800, h = 1000, eager = false, cls = "", sizes = "", caption = "" }) {
  const kind = tone === "sand" || tone === "product" ? "product" : "photo";
  return `<div class="art art--${kind} ${cls}" style="aspect-ratio:${ratio}">
  <span class="art__fb" aria-hidden="true">${ic ? icon(ic) : ""}${caption ? `<small>${caption}</small>` : ""}</span>
  <img src="images/${name}.webp" alt="${alt}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" ${sizes ? `sizes="${sizes}"` : ""} onerror="this.remove()">
</div>`;
}

/* ---------- Buttons ---------- */
export const btnFire = (label, href, extra = "") =>
  `<a class="btn btn--accent" href="${href}" data-magnetic ${extra}><span>${label}</span>${icon("arrow")}</a>`;
export const btnGhost = (label, href, cls = "") => `<a class="btn btn--line ${cls}" href="${href}"><span>${label}</span></a>`;
export const linkArrow = (label, href, cls = "") => `<a class="link-arrow ${cls}" href="${href}"><span>${label}</span>${icon("arrow")}</a>`;

/* ---------- Stars ---------- */
export const stars = (r = 5) => {
  let s = "";
  for (let i = 1; i <= 5; i++) s += `<span class="${i <= Math.round(r) ? "on" : ""}">${icon("star")}</span>`;
  return `<span class="stars" aria-hidden="true">${s}</span>`;
};

/* ---------- Product card: one cell of the catalogue sheet ---------- */
export function productCard(p, { eager = false } = {}) {
  const c = catById(p.cat);
  const badgeCls = p.badge?.startsWith("−") ? "badge--accent" : "badge--ink";
  return `<article class="card" data-product data-id="${p.id}" data-cat="${p.cat}" data-tab="${p.tab || ""}" data-price="${p.price}" data-name="${p.name}">
  <a class="card__media" href="product-${p.slug}.html" tabindex="-1" aria-hidden="true">
    ${art({ name: `product-${p.id}`, tone: "product", icon: c.icon, ratio: "1/1", w: 800, h: 800, alt: p.name, eager, caption: c.short })}
    <span class="card__alt">${art({ name: c.img, icon: c.icon, ratio: "1/1", alt: c.alt })}</span>
  </a>
  <p class="card__no" aria-hidden="true">${String(p.id).padStart(2, "0")}</p>
  ${p.badge ? `<span class="badge ${badgeCls}">${p.badge}</span>` : ""}
  <button class="fav" type="button" data-fav="${p.id}" aria-pressed="false" aria-label="Sevimlilarga qo'shish: ${p.name}">${icon("heart")}</button>
  <div class="card__body">
    <h3 class="card__title"><a href="product-${p.slug}.html">${p.name}</a></h3>
    ${p.rating ? `<p class="card__rating">${stars(p.rating)}<span>${p.rating} · ${p.reviews} sharh</span></p>` : ""}
    <p class="card__price"><b>${fmtPrice(p.price)}</b>${p.old ? `<s aria-label="Eski narx">${fmtPrice(p.old)}</s>` : ""}</p>
    <p class="card__inst">Oyiga [X] so'mdan</p>
    <button class="btn btn--ink btn--block" type="button" data-add="${p.id}">${icon("cart")}<span>Savatga</span></button>
  </div>
</article>`;
}
export const toneFor = () => "photo";

/* ---------- Head ---------- */
export function head({ title, desc, path = "index.html", preload = false, schema = false, bodyClass = "" }) {
  const ld = schema ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org", "@type": "SportingGoodsStore", name: "Piknic", url: SHOP.url,
    telephone: "+998555888444", image: `${SHOP.url}/images/morning.webp`,
    address: { "@type": "PostalAddress", streetAddress: "Furqat ko'chasi 2", addressLocality: "Toshkent", addressRegion: "Shayxontohur tumani", addressCountry: "UZ" },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "09:00", closes: "21:00" }],
    sameAs: [SHOP.instagram, SHOP.telegram],
  })}</script>` : "";
  return `<!doctype html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#D6D0C5">
<link rel="canonical" href="${SHOP.url}/${path === "index.html" ? "" : path}">
<meta property="og:type" content="website">
<meta property="og:locale" content="uz_UZ">
<meta property="og:site_name" content="Piknic">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SHOP.url}/${path === "index.html" ? "" : path}">
<meta property="og:image" content="${SHOP.url}/images/morning.webp">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23D6D0C5'/%3E%3Cpath d='M7 25V7h8.5a5.5 5.5 0 0 1 0 11H12v7Z' fill='%231F1E1C'/%3E%3Crect x='20' y='23' width='7' height='2' fill='%23ED5A0B'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=IBM+Plex+Mono:wght@400;500&display=swap">
${preload ? `<link rel="preload" as="image" href="images/morning.webp" fetchpriority="high">` : ""}
<link rel="stylesheet" href="assets/css/style.css">
<script>
  (function(){var d=document.documentElement;d.classList.add("js");
  var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!rm){d.classList.add("motion");}
  ${preload ? `try{if(!rm&&!sessionStorage.getItem("pk-intro")){d.classList.add("intro");setTimeout(function(){d.classList.remove("intro")},2600);}}catch(e){}` : ""}
  setTimeout(function(){if(!window.gsap){d.classList.remove("motion","intro");}},3500);})();
</script>
${ld}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Asosiy kontentga o'tish</a>`;
}

/* ---------- Header ---------- */
const NAV = [
  ["Katalog", "katalog.html"], ["Biz haqimizda", "about.html"], ["Yetkazib berish", "yetkazib-berish.html"],
  ["Kafolat", "kafolat.html"], ["Blog", "blog.html"], ["Kontaktlar", "kontaktlar.html"],
];
export function header({ over = false, current = "" } = {}) {
  const links = NAV.map(([l, h]) => `<li><a href="${h}" ${current === h ? 'aria-current="page"' : ""}>${l}</a></li>`).join("");
  return `<div class="announce" role="note">
  <div class="announce__in">
    <span>${icon("truck")}O'zbekiston bo'ylab yetkazib beramiz</span>
    <span class="announce__opt">${icon("wallet")}Bo'lib to'lash mavjud</span>
    <a href="${SHOP.phoneHref}">${icon("phone")}<span class="announce__num">${SHOP.phone}</span></a>
  </div>
</div>
<header class="header ${over ? "header--over" : ""}" data-header>
  <div class="header__in">
    <a class="wordmark" href="index.html" aria-label="Piknic — bosh sahifa">PIKNIC</a>
    <nav class="nav" aria-label="Asosiy menyu"><ul>${links}</ul></nav>
    <div class="header__tools">
      <a class="tool" href="katalog.html#qidiruv" data-search-open aria-label="Qidiruv">${icon("search")}</a>
      <a class="tool tool--hide-sm" href="sevimlilar.html" aria-label="Sevimlilar">${icon("heart")}<span class="tool__count" data-fav-count hidden>0</span></a>
      <a class="tool tool--cart" href="savat.html" aria-label="Savat" data-cart-target>${icon("cart")}<span class="tool__label">Savat</span><span class="tool__count" data-cart-count hidden>0</span></a>
      <a class="header__phone" href="${SHOP.phoneHref}">${SHOP.phone}</a>
      <div class="lang" role="group" aria-label="Til">
        <button type="button" aria-pressed="true">UZ</button><button type="button" aria-pressed="false" data-lang-ru>RU</button>
      </div>
      <button class="tool tool--menu" type="button" aria-expanded="false" aria-controls="menu" data-menu-open aria-label="Menyuni ochish">${icon("menu")}</button>
    </div>
  </div>
</header>
<div class="menu" id="menu" hidden data-menu>
  <div class="menu__in">
    <div class="menu__top"><span class="wordmark">PIKNIC</span><button class="tool" type="button" data-menu-close aria-label="Menyuni yopish">${icon("close")}</button></div>
    <nav aria-label="Mobil menyu"><ol class="menu__nav">${links}<li><a href="sevimlilar.html">Sevimlilar</a></li></ol></nav>
    <div class="menu__foot">
      <a class="menu__phone" href="${SHOP.phoneHref}">${icon("phone")}${SHOP.phone}</a>
      <p>${SHOP.addressShort} · ${SHOP.hours}</p>
      <div class="lang" role="group" aria-label="Til"><button type="button" aria-pressed="true">UZ</button><button type="button" aria-pressed="false" data-lang-ru>RU</button></div>
    </div>
  </div>
</div>
<div class="search" hidden data-search role="dialog" aria-modal="true" aria-label="Qidiruv">
  <div class="search__in">
    <form class="search__form" action="katalog.html" method="get" role="search">
      <label class="sr" for="search-q">Mahsulot qidirish</label>
      ${icon("search")}
      <input id="search-q" name="q" type="search" placeholder="Palatka, isitgich, termos…" autocomplete="off" data-search-input>
      <button class="tool" type="button" data-search-close aria-label="Qidiruvni yopish">${icon("close")}</button>
    </form>
    <ul class="search__results" data-search-results aria-live="polite"></ul>
    <p class="search__hint">Ommabop: <a href="katalog.html?cat=tents">Palatka</a> · <a href="katalog.html?cat=heating">Isitgich</a> · <a href="katalog.html?cat=power">Power station</a> · <a href="katalog.html?cat=winter">Snowboard</a></p>
  </div>
</div>`;
}

/* ---------- Footer + always-available UI ---------- */
export function footer() {
  return `<footer class="footer">
  <div class="footer__ridge" aria-hidden="true">${ridge()}</div>
  <div class="sheet footer__grid">
    <div class="footer__brand cell">
      <span class="wordmark">PIKNIC</span>
      <p class="footer__motto">Explore more. Live more.</p>
      <p>Kemping, piknik va qishki dam olish anjomlari do'koni</p>
      <div class="socials">
        <a href="${SHOP.instagram}" target="_blank" rel="noopener" aria-label="Instagram ${SHOP.handle}">${icon("instagram")}</a>
        <a href="${SHOP.telegram}" target="_blank" rel="noopener" aria-label="Telegram ${SHOP.handle}">${icon("telegram")}</a>
        <span class="socials__missing" title="YouTube manzili berilmagan">${icon("youtube")}<small>[YOUTUBE MANZILI]</small></span>
      </div>
    </div>
    <nav class="cell" aria-label="Katalog"><h2 class="lbl">Katalog</h2><ul>
      ${CATEGORIES.map((c) => `<li><a href="katalog.html?cat=${c.id}">${c.short}</a></li>`).join("")}
    </ul></nav>
    <nav class="cell" aria-label="Xaridorlarga"><h2 class="lbl">Xaridorlarga</h2><ul>
      <li><a href="yetkazib-berish.html">Yetkazib berish va to'lov</a></li>
      <li><a href="kafolat.html">Kafolat va qaytarish</a></li>
      <li><a href="faq.html">Savol-javob</a></li>
      <li><a href="blog.html">Blog</a></li>
    </ul></nav>
    <nav class="cell" aria-label="Kompaniya"><h2 class="lbl">Kompaniya</h2><ul>
      <li><a href="about.html">Biz haqimizda</a></li>
      <li><a href="kontaktlar.html">Kontaktlar</a></li>
      <li><a href="https://uzum.uz" target="_blank" rel="noopener">Uzum Market'dagi do'kon</a> <small class="ph">[HAVOLA]</small></li>
      <li><a href="oferta.html">Ommaviy oferta</a></li>
    </ul></nav>
  </div>
  <div class="sheet footer__mega" aria-hidden="true"><span class="wear">PIKNIC</span></div>
  <div class="sheet footer__bottom">
    <p>© 2026 Piknic. Barcha huquqlar himoyalangan.</p>
    <ul class="pay" aria-label="To'lov usullari">${PAYMENTS.map((p) => `<li>${p}</li>`).join("")}</ul>
    <p class="footer__coords" aria-hidden="true">41.32° N · 69.24° E</p>
  </div>
</footer>
<div class="float" role="group" aria-label="Tezkor aloqa">
  <button class="float__btn float__toggle" type="button" aria-expanded="false" aria-label="Tezkor aloqa: Telegram va qo'ng'iroq" data-float-toggle>${icon("chat")}</button>
  <a class="float__btn float__btn--tg" href="${SHOP.telegram}" target="_blank" rel="noopener" aria-label="Telegram orqali yozish">${icon("telegram")}</a>
  <a class="float__btn float__btn--call" href="${SHOP.phoneHref}" aria-label="Qo'ng'iroq qilish">${icon("phone")}</a>
  <a class="float__btn float__btn--top" href="#top" data-to-top aria-label="Yuqoriga qaytish">${icon("up")}</a>
</div>
<nav class="tabbar" aria-label="Pastki menyu">
  <a href="index.html" data-tab-home>${icon("home")}<span>Bosh sahifa</span></a>
  <a href="katalog.html">${icon("grid")}<span>Katalog</span></a>
  <a href="katalog.html#qidiruv" data-search-open>${icon("search")}<span>Qidiruv</span></a>
  <a href="savat.html" data-cart-target>${icon("cart")}<span>Savat</span><i class="tabbar__count" data-cart-count hidden>0</i></a>
  <a href="profil.html">${icon("user")}<span>Profil</span></a>
</nav>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

export function scripts({ motion = true } = {}) {
  return `${motion ? `<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js" defer></script>` : ""}
<script src="assets/js/data.js" defer></script>
<script src="assets/js/app.js" defer></script>
</body>
</html>`;
}

/* ---------- Inner page header: a sheet title block ---------- */
// short titles are set in the heavy printed display, long ones in the condensed voice
export function pageHero({ eyebrow = "", title, lead = "", crumbs = [], sheet = "" }) {
  const big = title.length <= 16;
  const bc = `<nav class="crumbs" aria-label="Yo'l"><ol><li><a href="index.html">Bosh sahifa</a></li>${crumbs.map(([l, h]) => h ? `<li><a href="${h}">${l}</a></li>` : `<li aria-current="page">${l}</li>`).join("")}</ol></nav>`;
  return `<section class="phero ${big ? "phero--big" : ""}">
  <div class="sheet phero__top">${bc}<p class="phero__sheet" aria-hidden="true">${sheet || "Piknic · Toshkent"}</p></div>
  <div class="sheet phero__grid">
    <h1 class="phero__title ${big ? "wear" : ""}" ${big ? `style="--n:${title.length}"` : "data-split"}>${title}</h1>
    ${eyebrow || lead ? `<div class="phero__side">${eyebrow ? lbl(eyebrow) : ""}${lead ? `<p class="phero__lead" data-reveal>${lead}</p>` : ""}</div>` : ""}
  </div>
</section>`;
}

export { SHOP, CATEGORIES, PRODUCTS, PAYMENTS, fmtPrice, catById };
