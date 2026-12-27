import { head, header, footer, scripts, ridge, divider, icon, art, btnFire, btnGhost, linkArrow, stars, productCard, toneFor, pageHero, SHOP, CATEGORIES, PRODUCTS, PAYMENTS, fmtPrice, catById } from "./partials.mjs";
import { FAQ, VIDEOS, monthly } from "./data.mjs";

const shell = (meta, body, { current = "" } = {}) =>
  `${head(meta)}
${header({ current })}
<main id="main">
${body}
</main>
${footer()}
${scripts()}`;

const ctaBand = () => `<section class="band">
  <div class="sheet band__in">
    <h2 class="h3">Savolingiz bormi? Yozing yoki qo'ng'iroq qiling — mos variantni birga tanlaymiz.</h2>
    <div class="band__ctas">
      <a class="btn btn--ink" href="${SHOP.telegram}" target="_blank" rel="noopener">${icon("telegram")}<span>Telegram'ga yozish</span></a>
      <a class="btn btn--line" href="${SHOP.phoneHref}">${icon("phone")}<span>${SHOP.phone}</span></a>
    </div>
  </div>
</section>`;

/* ---------- Katalog ---------- */
export function catalogPage() {
  return shell({ title: "Katalog — Piknic", desc: "Palatka, isitgich, gaz plita, power station, kemping mebeli, oshxona anjomlari va qishki sport mahsulotlari. Ochiq narxlar.", path: "katalog.html" },
  `${pageHero({ title: "Katalog", lead: "Kemping, piknik va qishki dam olish uchun anjomlar. Narxlar ochiq, har biri videoda sinalgan.", crumbs: [["Katalog"]] })}
<section class="catalog" data-catalog>
  <div class="sheet">
    <form class="filters" data-filters role="search" aria-label="Mahsulotlarni saralash" onsubmit="return false">
      <div class="filters__search" id="qidiruv">
        <label class="sr" for="cat-q">Katalogdan qidirish</label>
        ${icon("search")}
        <input id="cat-q" type="search" name="q" placeholder="Mahsulot nomi…" data-f-q autocomplete="off">
      </div>
      <fieldset class="chips" data-f-cat>
        <legend class="sr">Kategoriya</legend>
        <label class="chip"><input type="radio" name="cat" value="" checked><span>Hammasi</span></label>
        ${CATEGORIES.map((c) => `<label class="chip"><input type="radio" name="cat" value="${c.id}"><span>${c.short}</span></label>`).join("")}
      </fieldset>
      <div class="filters__row">
        <div class="field field--inline">
          <label for="f-price">Narx</label>
          <div class="select"><select id="f-price" data-f-price>
            <option value="">Har qanday narx</option>
            <option value="0-300000">300 000 so'mgacha</option>
            <option value="300000-1000000">300 000 — 1 000 000 so'm</option>
            <option value="1000000-5000000">1 000 000 — 5 000 000 so'm</option>
            <option value="5000000-999999999">5 000 000 so'mdan yuqori</option>
          </select>${icon("chevron")}</div>
        </div>
        <div class="field field--inline">
          <label for="f-sort">Saralash</label>
          <div class="select"><select id="f-sort" data-f-sort>
            <option value="pop">Ommabop</option>
            <option value="asc">Avval arzonlari</option>
            <option value="desc">Avval qimmatlari</option>
            <option value="name">Nomi bo'yicha</option>
          </select>${icon("chevron")}</div>
        </div>
        <p class="filters__count" aria-live="polite"><span data-f-count>${PRODUCTS.length}</span> ta mahsulot</p>
      </div>
    </form>
    <div class="grid-products" data-catalog-grid>
      ${PRODUCTS.map((p, i) => productCard(p, { eager: i < 2 })).join("")}
    </div>
    <div class="empty" data-catalog-empty hidden>
      ${ridge("empty__ridge")}
      <h2 class="h3">Hech narsa topilmadi</h2>
      <p>So'rovni o'zgartirib ko'ring yoki bizga yozing — kerakli anjomni topib beramiz.</p>
      <div class="empty__ctas"><button class="btn btn--ink" type="button" data-f-reset>Filtrlarni tozalash</button><a class="btn btn--line" href="${SHOP.telegram}" target="_blank" rel="noopener">${icon("telegram")}<span>Telegram'ga yozish</span></a></div>
    </div>
  </div>
</section>`, { current: "katalog.html" });
}

/* ---------- Product ---------- */
export function productPage(p) {
  const c = catById(p.cat);
  const related = PRODUCTS.filter((x) => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
  const video = VIDEOS.find((v) => v.cat === p.cat);
  const specs = [["Kategoriya", c.name], ...(p.id === 1 ? [["Material", "600D"]] : []), ...(p.id === 2 ? [["Sig'imi", "2–3 kishi"]] : []), ["Narxi", fmtPrice(p.price)], ["Bo'lib to'lash", "Uzum Nasiya: 3, 6 yoki 12 oy"], ["Kafolat", "Zavod nuqsoniga 14 kun ichida almashtirish"], ["Yetkazish", "Toshkentda 1 kun, viloyatlarga 2–5 kun"]];
  return shell({ title: `${p.name} — ${fmtPrice(p.price)} | Piknic`, desc: `${p.name}: ${fmtPrice(p.price)}. Toshkentdagi do'konda ko'ring yoki O'zbekiston bo'ylab yetkazib berish bilan buyurtma qiling.`, path: `product-${p.slug}.html` },
  `<section class="pdp" data-product data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">
  <div class="sheet">
    <nav class="crumbs" aria-label="Yo'l"><ol><li><a href="index.html">Bosh sahifa</a></li><li><a href="katalog.html">Katalog</a></li><li><a href="katalog.html?cat=${c.id}">${c.short}</a></li><li aria-current="page">${p.name}</li></ol></nav>
    <div class="pdp__grid">
      <div class="gallery" data-gallery>
        <div class="gallery__main">
          <div class="gallery__slide is-on" data-g-slide>${art({ name: `product-${p.id}`, tone: "sand", icon: c.icon, ratio: "1/1", w: 1000, h: 1000, alt: p.name, eager: true })}</div>
          <div class="gallery__slide" data-g-slide>${art({ name: c.img, tone: toneFor(c.id), icon: c.icon, ratio: "1/1", alt: c.alt })}</div>
          <div class="gallery__slide" data-g-slide>${art({ name: `video-${video ? video.id : 1}`, tone: "night", icon: c.icon, ratio: "1/1", alt: video ? video.title : p.name })}</div>
          ${p.badge ? `<span class="badge ${p.badge.startsWith("−") ? "badge--accent" : "badge--ink"}">${p.badge}</span>` : ""}
        </div>
        <div class="gallery__thumbs" role="group" aria-label="Rasmlar">
          ${[0, 1, 2].map((i) => `<button type="button" class="gallery__thumb ${i === 0 ? "is-on" : ""}" data-g-thumb="${i}" aria-label="${i + 1}-rasm" aria-pressed="${i === 0}">${art({ name: [`product-${p.id}`, c.img, `video-${video ? video.id : 1}`][i], tone: ["sand", toneFor(c.id), "night"][i], icon: c.icon, ratio: "1/1", w: 200, h: 200 })}</button>`).join("")}
        </div>
      </div>
      <div class="pdp__info">
        <p class="lbl">${c.name}</p>
        <h1 class="pdp__title">${p.name}</h1>
        ${p.rating ? `<p class="card__rating">${stars(p.rating)}<span><b>${p.rating}</b> (${p.reviews} sharh)</span></p>` : ""}
        <p class="pdp__price"><b>${fmtPrice(p.price)}</b>${p.old ? `<s aria-label="Eski narx">${fmtPrice(p.old)}</s>` : ""}</p>
        <p class="pdp__inst">${icon("wallet")}Oyiga ${monthly(p.price)}dan · Uzum Nasiya orqali 3, 6 yoki 12 oyga</p>
        <div class="pdp__buy">
          <div class="qty" data-qty>
            <button type="button" data-qty-minus aria-label="Kamaytirish">${icon("minus")}</button>
            <input type="number" value="1" min="1" max="99" aria-label="Soni" data-qty-input>
            <button type="button" data-qty-plus aria-label="Ko'paytirish">${icon("plus")}</button>
          </div>
          <button class="btn btn--accent btn--grow" type="button" data-add="${p.id}" data-magnetic><span>Savatga qo'shish</span><${icon("cart")}</button>
          <button class="fav fav--big" type="button" data-fav="${p.id}" aria-pressed="false" aria-label="Sevimlilarga qo'shish: ${p.name}">${icon("heart")}</button>
        </div>
        <ul class="pdp__perks">
          <li>${icon("truck")}<span>Toshkentda 1 kunda, viloyatlarga 2–5 kunda</span></li>
          <li>${icon("store")}<span>Do'konda ko'rish mumkin: ${SHOP.addressShort}</span></li>
          <li>${icon("shield")}<span>Zavod nuqsoni bo'lsa 14 kun ichida almashtirib beramiz</span></li>
        </ul>
        <details class="acc__item" open><summary><span>Xususiyatlari</span><i>${icon("plus")}</i></summary>
          <div class="acc__a"><dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
        </details>
        <details class="acc__item"><summary><span>Tavsif</span><i>${icon("plus")}</i></summary>
          <div class="acc__a"><p>${p.name} — «${c.name}» bo'limidan. Har bir mahsulotni sotuvga chiqarishdan oldin o'zimiz tabiatda sinab ko'ramiz. Toshkentdagi do'konimizda ushlab, ochib ko'rishingiz mumkin; savollar bo'lsa, Telegram'ga yozing — tanlashda yordam beramiz.</p></div>
        </details>
      </div>
    </div>
  </div>
</section>
<section class="pdp-video">
  <div class="sheet pdp-video__in">
    <div>
      <p class="lbl">Videoda sinalgan</p>
      <h2 class="h2 h2--light">Sotib olishdan oldin — qanday ishlashini ko'ring</h2>
      <p>Bu mahsulotning sinov videosi Instagram sahifamizda.</p>
      <a class="btn btn--line-light" href="${SHOP.instagram}" target="_blank" rel="noopener">${icon("instagram")}<span>@piknic_uz</span></a>
    </div>
    <button class="vcard__play pdp-video__card" type="button" data-video="${video ? video.id : 1}" data-title="${video ? video.title : p.name}" aria-label="Videoni ko'rish">
      ${art({ name: `video-${video ? video.id : 1}`, tone: "night", icon: c.icon, ratio: "9/16", w: 720, h: 1280, alt: video ? video.title : p.name })}
      <span class="vcard__btn">${icon("play")}</span>
    </button>
  </div>
</section>
<dialog class="vdialog" data-vdialog aria-labelledby="vdialog-title">
  <div class="vdialog__in">
    <button class="tool vdialog__close" type="button" data-vdialog-close aria-label="Yopish">${icon("close")}</button>
    <div class="vdialog__media" data-vdialog-media></div>
    <div class="vdialog__text">
      <p class="lbl">Video tez orada</p>
      <h3 id="vdialog-title" data-vdialog-title></h3>
      <p>Bu sinov videosi hozircha Instagram sahifamizda. Saytga tez orada qo'shiladi.</p>
      <a class="btn btn--accent" href="${SHOP.instagram}" target="_blank" rel="noopener"><span>Instagram'da ko'rish</span><${icon("arrowUR")}</a>
    </div>
  </div>
</dialog>
<section class="related">
  <div class="sheet">
    <div class="best__head"><h2 class="h2">Bular ham kerak bo'lishi mumkin</h2>${linkArrow("Katalog", "katalog.html")}</div>
    <div class="grid-products">${related.map((x) => productCard(x)).join("")}</div>
  </div>
</section>`, { current: "katalog.html" });
}

/* ---------- Cart + checkout ---------- */
export function cartPage() {
  return shell({ title: "Savat — Piknic", desc: "Savatingizdagi mahsulotlar va buyurtmani rasmiylashtirish.", path: "savat.html" },
  `${pageHero({ title: "Savat", crumbs: [["Savat"]] })}
<section class="cart" data-cart-page>
  <div class="sheet">
    <noscript><p class="notice">Savat ishlashi uchun brauzerda JavaScript yoqilgan bo'lishi kerak. Buyurtma uchun qo'ng'iroq qiling: <a href="${SHOP.phoneHref}">${SHOP.phone}</a></p></noscript>
    <div class="cart__grid" data-cart-full hidden>
      <div>
        <ul class="cart__list" data-cart-list></ul>
        <a class="link-arrow link-arrow--back" href="katalog.html">${icon("arrow", "flip")}<span>Xaridni davom ettirish</span></a>
      </div>
      <aside class="checkout" aria-labelledby="co-h">
        <h2 id="co-h" class="h3">Buyurtmani rasmiylashtirish</h2>
        <dl class="checkout__sum">
          <div><dt>Mahsulotlar (<span data-cart-qty>0</span>)</dt><dd data-cart-subtotal>0 so'm</dd></div>
          <div><dt>Yetkazib berish</dt><dd>Manzilga bog'liq</dd></div>
          <div class="checkout__total"><dt>Jami</dt><dd data-cart-total>0 so'm</dd></div>
        </dl>
        <form class="form" data-checkout novalidate>
          <div class="field"><label for="co-name">Ism</label><input id="co-name" name="name" autocomplete="name" required minlength="2"><p class="field__err" role="alert">Ismingizni yozing</p></div>
          <div class="field"><label for="co-phone">Telefon</label><div class="phone-input"><span>+998</span><input id="co-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" required data-phone></div><p class="field__err" role="alert">Raqamni to'liq kiriting: 9 ta raqam</p></div>
          <div class="field"><label for="co-addr">Manzil</label><textarea id="co-addr" name="address" rows="2" autocomplete="street-address" required minlength="5" placeholder="Shahar, ko'cha, uy"></textarea><p class="field__err" role="alert">Yetkazib berish manzilini yozing</p></div>
          <fieldset class="field paygroup"><legend>To'lov usuli</legend>
            ${PAYMENTS.map((m, i) => `<label class="radio"><input type="radio" name="pay" value="${m}" ${i === 0 ? "checked" : ""}><span>${m}</span></label>`).join("")}
          </fieldset>
          <button class="btn btn--accent btn--block" type="submit"><span>Buyurtma berish</span><${icon("arrow")}</button>
          <p class="form__note">Ma'lumotlaringiz faqat buyurtmani yetkazish uchun ishlatiladi</p>
        </form>
      </aside>
    </div>
    <div class="empty" data-cart-empty>
      ${ridge("empty__ridge")}
      <h2 class="h3">Savatingiz hozircha bo'sh</h2>
      <p>Katalogdan kerakli anjomni tanlang — palatkadan termosgacha.</p>
      <div class="empty__ctas">${btnFire("Katalogni ko'rish", "katalog.html")}</div>
    </div>
    <div class="done" data-cart-done hidden tabindex="-1">
      <span class="done__ico">${icon("check")}</span>
      <h2 class="h2">Rahmat! Buyurtmangiz qabul qilindi</h2>
      <p>Buyurtma raqami: <b data-order-id>—</b>. Tez orada siz bilan bog'lanib, buyurtmani tasdiqlaymiz.</p>
      <div class="empty__ctas"><a class="btn btn--ink" href="index.html"><span>Bosh sahifaga</span></a><a class="btn btn--line" href="profil.html"><span>Buyurtmalarim</span></a></div>
    </div>
  </div>
</section>`);
}

/* ---------- About ---------- */
export function aboutPage() {
  return shell({ title: "Biz haqimizda — Piknic", desc: "Piknic — Toshkentdagi kemping, piknik va qishki dam olish anjomlari do'koni. Har bir mahsulotni o'zimiz sinab ko'ramiz.", path: "about.html" },
  `${pageHero({ eyebrow: "Biz haqimizda", title: "Biz tabiatni sevamiz va dam olishingiz qulay bo'lishini istaymiz", crumbs: [["Biz haqimizda"]] })}
<section class="prose-split">
  <div class="sheet prose-split__grid">
    <div class="prose">
      <p class="lead">Piknic oddiy g'oyadan boshlangan: O'zbekistonda tog'ga, ko'l bo'yiga yoki dala hovliga chiqmoqchi bo'lgan odam kerakli anjomni bir joydan, ishonch bilan sotib olsin.</p>
      <p>Bugun bizda palatka, isitish uskunalari, gaz plita, power station, kemping mebeli, oshxona anjomlari va qishki sport uchun yuzlab mahsulot bor. Har birini avval o'zimiz tabiatda sinab ko'ramiz. Ishlamasa, sotmaymiz.</p>
      <p>Toshkentdagi do'konimizga kelib, mahsulotni ushlab ko'rishingiz mumkin. Viloyatdagi xaridorlarga esa butun O'zbekiston bo'ylab yetkazib beramiz.</p>
      <p>Har bir sinovni videoga olamiz va Instagram'da ko'rsatamiz: Instagram'da 700 dan ortiq sharh-video bor.</p>
    </div>
    <div class="prose-split__media">${art({ name: "about-1", tone: "dawn", icon: "tent", alt: "Kanvas ustida tartib bilan terilgan kemping anjomlari" })}</div>
  </div>
</section>
<section class="numbers numbers--sand">
  <div class="sheet numbers__grid">
    <div class="num"><p class="num__v">202 000+</p><p class="num__l">Instagram'dagi obunachilar</p></div>
    <div class="num"><p class="num__v">2 000+</p><p class="num__l">Uzum Market orqali bajarilgan buyurtmalar</p></div>
    <div class="num"><p class="num__v">4.7<i class="num__star">${icon("star")}</i></p><p class="num__l">600+ xaridor bahosi</p></div>
    <div class="num"><p class="num__v">500+</p><p class="num__l">turdagi mahsulot</p></div>
  </div>
</section>
<section class="values-page">
  <div class="sheet">
    <h2 class="h2">Bizning qadriyatlar</h2>
    <ol class="vlist">
      <li><span>01</span><div><h3>Halollik</h3><p>Narx va xususiyatlarni ochiq aytamiz.</p></div></li>
      <li><span>02</span><div><h3>Sinov</h3><p>Har bir mahsulotni o'zimiz tekshiramiz.</p></div></li>
      <li><span>03</span><div><h3>G'amxo'rlik</h3><p>Sotgandan keyin ham yoningizdamiz.</p></div></li>
    </ol>
  </div>
</section>
${ctaBand()}`, { current: "about.html" });
}

/* ---------- Delivery & payment ---------- */
export function deliveryPage() {
  return shell({ title: "Yetkazib berish va to'lov — Piknic", desc: "Toshkentda 1 kunda, viloyatlarga 2–5 kunda yetkazib beramiz. Click, Payme, Uzum Nasiya, naqd pul yoki karta.", path: "yetkazib-berish.html" },
  `${pageHero({ eyebrow: "Xaridorlarga", title: "Yetkazib berish va to'lov", lead: "O'zbekistonning barcha viloyatlariga yetkazib beramiz.", crumbs: [["Yetkazib berish va to'lov"]] })}
<section class="info">
  <div class="sheet info__grid">
    <article class="info__card info__card--ink">
      ${icon("truck")}
      <h2 class="h3">Toshkent bo'ylab</h2>
      <p class="info__big">1 kun</p>
      <p>Do'kondan o'zingiz olib ketishingiz ham mumkin: ${SHOP.addressShort}, ${SHOP.hours.toLowerCase()}.</p>
    </article>
    <article class="info__card">
      ${icon("route")}
      <h2 class="h3">Viloyatlarga</h2>
      <p class="info__big">2–5 kun</p>
      <p>Samarqand, Farg'ona, Qarshi, Nukus — qaysi shaharda bo'lmang, buyurtmangiz yetib boradi. Narxi manzilga bog'liq.</p>
    </article>
  </div>
</section>
<section class="info info--sand">
  <div class="sheet info__split">
    <div><h2 class="h2">To'lov usullari</h2><p>Buyurtmani rasmiylashtirishda qulay usulni tanlaysiz.</p></div>
    <ul class="paybig">${PAYMENTS.map((m) => `<li>${m}</li>`).join("")}</ul>
  </div>
  <div class="sheet info__split">
    <div><h2 class="h2">Bo'lib to'lash</h2></div>
    <div class="prose"><p class="lead">Kerakli anjomni hozir oling, pulini oyma-oy to'lang. Uzum Nasiya orqali 3, 6 yoki 12 oyga.</p><p>Rasmiylashtirishda yordam beramiz — do'konda yoki telefon orqali hammasini tushuntirib beramiz.</p></div>
  </div>
</section>
${ctaBand()}`, { current: "yetkazib-berish.html" });
}

/* ---------- Warranty ---------- */
export function warrantyPage() {
  return shell({ title: "Kafolat va qaytarish — Piknic", desc: "Zavod nuqsoni chiqsa, mahsulotni almashtirib beramiz yoki pulini qaytaramiz.", path: "kafolat.html" },
  `${pageHero({ eyebrow: "Xaridorlarga", title: "Kafolat va qaytarish", lead: "Zavod nuqsoni chiqsa, mahsulotni almashtirib beramiz. Bahslashmaymiz.", crumbs: [["Kafolat va qaytarish"]] })}
<section class="info">
  <div class="sheet info__split">
    <div><p class="info__big info__big--accent">14 kun</p><p>almashtirish yoki pulni qaytarish muddati</p></div>
    <div class="prose">
      <p class="lead">Zavod nuqsoni bo'lsa, 14 kun ichida almashtirib beramiz yoki pulini qaytaramiz.</p>
      <h2 class="h3">Qanday murojaat qilinadi</h2>
      <ol class="olist">
        <li>Telegram'ga yozing yoki ${SHOP.phone} raqamiga qo'ng'iroq qiling.</li>
        <li>Nuqsonni tasvirlab bering, iloji bo'lsa rasm yoki video yuboring.</li>
        <li>Almashtirish yoki pulni qaytarishni birga kelishib olamiz.</li>
      </ol>
      <h2 class="h3">Kafolat shartlari</h2>
      <p>Kafolat zavod nuqsonlariga tegishli. Mahsulot to'liq komplektda va chek yoki buyurtma raqami bilan qaytariladi. Noto'g'ri foydalanish natijasidagi shikastlar kafolatga kirmaydi.</p>
    </div>
  </div>
</section>
${ctaBand()}`, { current: "kafolat.html" });
}

/* ---------- FAQ ---------- */
export function faqPage() {
  const extra = [
    ["Qanday to'lash mumkin?", "Click, Payme, Uzum Nasiya, naqd pul yoki karta orqali."],
    ["Do'kon qayerda joylashgan?", `${SHOP.address}. ${SHOP.hours}.`],
    ["Buyurtmani qanday beraman?", "Katalogdan mahsulotni tanlab, savatga qo'shing. Ism, telefon va manzilni yozing, to'lov usulini tanlang."],
  ];
  return shell({ title: "Savol-javob — Piknic", desc: "Yetkazib berish, bo'lib to'lash, kafolat va mahsulot tanlash bo'yicha ko'p beriladigan savollar.", path: "faq.html" },
  `${pageHero({ eyebrow: "Xaridorlarga", title: "Savol-javob", lead: "Javob topilmasa, Telegram'ga yozing — tez javob beramiz.", crumbs: [["Savol-javob"]] })}
<section class="faq faq--page">
  <div class="sheet faq__grid">
    <div></div>
    <div class="acc">${[...FAQ, ...extra].map(([q, a], i) => `<details class="acc__item" ${i === 0 ? "open" : ""}><summary><span>${q}</span><i>${icon("plus")}</i></summary><div class="acc__a"><p>${a}</p></div></details>`).join("")}</div>
  </div>
</section>
${ctaBand()}`);
}

/* ---------- Blog ---------- */
export function blogPage() {
  return shell({ title: "Blog — Piknic", desc: "Kemping, piknik va qishki dam olish bo'yicha maslahatlar.", path: "blog.html" },
  `${pageHero({ title: "Blog", lead: "Anjom tanlash, tabiatda dam olish va sinovlarimiz haqida.", crumbs: [["Blog"]] })}
<section class="blog">
  <div class="sheet blog__grid">
    <a class="post post--lead" href="blog-maqola.html">
      ${art({ name: "cat-heating", tone: "snow", icon: "flame", ratio: "16/10", alt: "Sovuq tongda choynakli ko'chma gaz plita" })}
      <div class="post__body"><span class="lbl">Qo'llanma</span><h2 class="h3">Qishda chodirda qanday isinish mumkin: isitgich tanlash bo'yicha qisqa qo'llanma</h2><p>Isitgich turlari, xavfsizlik va chodir hajmiga qarab tanlash.</p><span class="link-arrow"><span>O'qish</span>${icon("arrow")}</span></div>
    </a>
    <a class="post" href="${SHOP.instagram}" target="_blank" rel="noopener">${art({ name: "video-2", icon: "bolt", ratio: "16/10", alt: "Kechqurun kemping stolida ishlayotgan power station" })}<div class="post__body"><span class="lbl">Video</span><h2 class="h3">Power station 5000W sinovi</h2><p>700 dan ortiq sharh-video — Instagram sahifamizda.</p></div></a>
    <a class="post" href="katalog.html?cat=tents">${art({ name: "cat-tents", icon: "tent", ratio: "16/10", alt: "Tog' qirida eshigi ochiq palatka" })}<div class="post__body"><span class="lbl">Katalog</span><h2 class="h3">Palatka va chodirlar: 45 mahsulot</h2><p>Sayohat chodirlaridan havoli chodirlargacha.</p></div></a>
  </div>
</section>`, { current: "blog.html" });
}

export function articlePage() {
  return shell({ title: "Qishda chodirda qanday isinish mumkin — Piknic blogi", desc: "Isitgich tanlash bo'yicha qisqa qo'llanma: turlari, xavfsizlik, chodir hajmi.", path: "blog-maqola.html" },
  `${pageHero({ eyebrow: "Blog · Qo'llanma", title: "Qishda chodirda qanday isinish mumkin", lead: "Isitgich tanlash bo'yicha qisqa qo'llanma.", crumbs: [["Blog", "blog.html"], ["Maqola"]] })}
<article class="article">
  <div class="sheet article__in">
    ${art({ name: "video-1", tone: "night", icon: "flame", ratio: "16/9", alt: "Qishki chodir ichida ishlayotgan isitgich" })}
    <div class="prose">
      <p class="lead">Qishki sayohatda eng ko'p beriladigan savol — chodirni nima bilan va qanday xavfsiz isitish mumkin.</p>
      <h2 class="h3">1. Avval chodir hajmini biling</h2>
      <p>Isitgich quvvati chodir ichidagi havo hajmiga mos bo'lishi kerak. Kichik sayohat chodiri va katta havoli chodir uchun turli modellar kerak bo'ladi.</p>
      <h2 class="h3">2. Isitgich turini tanlang</h2>
      <p>Gazli isitgichlar yengil va tez qiziydi, avtonom isitgichlar esa uzoq vaqt bir tekis issiqlik beradi. Har birining o'z sharoiti bor.</p>
      <h2 class="h3">3. Xavfsizlikni unutmang</h2>
      <p>Chodirni muntazam shamollating, isitgichni yonuvchi narsalardan uzoqroq qo'ying va ishlab chiqaruvchi yo'riqnomasiga amal qiling.</p>
      <h2 class="h3">Qaysi biri sizga mos?</h2>
      <p>Qaysi isitgich chodiringizni isitadi? Yozing, hisoblab beramiz.</p>
      <p><a class="btn btn--ink" href="${SHOP.telegram}" target="_blank" rel="noopener">${icon("telegram")}<span>Telegram'ga yozish</span></a></p>
    </div>
  </div>
</article>`, { current: "blog.html" });
}

/* ---------- Contacts ---------- */
export function contactsPage() {
  return shell({ title: "Kontaktlar — Piknic", desc: `${SHOP.address}. ${SHOP.hours}. ${SHOP.phone}.`, path: "kontaktlar.html", schema: true },
  `${pageHero({ title: "Kontaktlar", lead: "Kelib, ushlab, ochib ko'ring. Hammasini ko'rsatib, tushuntirib beramiz.", crumbs: [["Kontaktlar"]] })}
<section class="shop shop--page" id="dokon">
  <div class="sheet shop__grid">
    <div class="shop__info">
      <dl class="contact-list">
        <div><dt>Manzil</dt><dd>${SHOP.address}</dd></div>
        <div><dt>Ish vaqti</dt><dd>${SHOP.hours}</dd></div>
        <div><dt>Telefon</dt><dd><a href="${SHOP.phoneHref}">${SHOP.phone}</a></dd></div>
        <div><dt>Telegram</dt><dd><a href="${SHOP.telegram}" target="_blank" rel="noopener">@piknic_uz</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="${SHOP.instagram}" target="_blank" rel="noopener">@piknic_uz</a></dd></div>
      </dl>
      <div class="shop__ctas">
        <a class="btn btn--accent" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener">${icon("route")}<span>Yo'nalish olish</span></a>
        <a class="btn btn--line" href="${SHOP.phoneHref}">${icon("phone")}<span>Qo'ng'iroq qilish</span></a>
      </div>
    </div>
    <div class="map" data-map data-q="${SHOP.mapQuery}">
      <div class="map__ph"><img class="map__topo" src="assets/img/topo.svg" alt="" width="960" height="640" loading="lazy"><p>${icon("pin")}Xarita yuklanmoqda…</p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener">Google Xaritada ochish</a></div>
    </div>
  </div>
</section>
<section class="shop__photo shop__photo--page">${art({ name: "hero-wide", icon: "tent", ratio: "21/9", w: 2048, h: 1144, alt: "Ryukzakli sayyoh Tyan-Shan tog'larida qir bo'ylab ko'tarilmoqda", cls: "art--wide" })}</section>`, { current: "kontaktlar.html" });
}

/* ---------- Favorites ---------- */
export function favoritesPage() {
  return shell({ title: "Sevimlilar — Piknic", desc: "Siz saqlagan mahsulotlar.", path: "sevimlilar.html" },
  `${pageHero({ title: "Sevimlilar", lead: "Yoqqan mahsulotlarni yurakcha bilan saqlang — ular shu brauzerda qoladi.", crumbs: [["Sevimlilar"]] })}
<section class="catalog" data-favs-page>
  <div class="sheet">
    <div class="grid-products" data-favs-grid>
      ${PRODUCTS.map((p) => productCard(p).replace("<article class=\"card\"", "<article class=\"card\" hidden")).join("")}
    </div>
    <div class="empty" data-favs-empty>
      ${ridge("empty__ridge")}
      <h2 class="h3">Hozircha sevimlilar yo'q</h2>
      <p>Mahsulot kartasidagi yurakchani bosing — u shu yerda paydo bo'ladi.</p>
      <div class="empty__ctas">${btnFire("Katalogni ko'rish", "katalog.html")}</div>
    </div>
  </div>
</section>`);
}

/* ---------- Profile ---------- */
export function profilePage() {
  return shell({ title: "Profil — Piknic", desc: "Ma'lumotlaringiz va buyurtmalaringiz.", path: "profil.html" },
  `${pageHero({ title: "Profil", crumbs: [["Profil"]] })}
<section class="profile" data-profile>
  <div class="sheet profile__grid">
    <div>
      <p class="notice">${icon("info")}<span>Hisobga kirish hali ulanmagan. Ma'lumotlar faqat shu brauzerda saqlanadi va buyurtma berishda avtomatik to'ldiriladi.</span></p>
      <form class="form" data-profile-form novalidate>
        <div class="field"><label for="pr-name">Ism</label><input id="pr-name" name="name" autocomplete="name"></div>
        <div class="field"><label for="pr-phone">Telefon</label><div class="phone-input"><span>+998</span><input id="pr-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" data-phone></div></div>
        <div class="field"><label for="pr-addr">Manzil</label><textarea id="pr-addr" name="address" rows="2" autocomplete="street-address"></textarea></div>
        <button class="btn btn--ink" type="submit"><span>Saqlash</span></button>
      </form>
    </div>
    <div>
      <h2 class="h3">Buyurtmalarim</h2>
      <ul class="orders" data-orders></ul>
      <p class="orders__empty" data-orders-empty>Hozircha buyurtma yo'q.</p>
    </div>
  </div>
</section>`);
}

/* ---------- Offer ---------- */
export function offerPage() {
  return shell({ title: "Ommaviy oferta — Piknic", desc: "Piknic ommaviy ofertasi.", path: "oferta.html" },
  `${pageHero({ title: "Ommaviy oferta", crumbs: [["Ommaviy oferta"]] })}
<section class="article"><div class="sheet article__in"><div class="prose"><p class="lead">Ommaviy oferta matni yangilanmoqda.</p><p>Shartlar bo'yicha savollaringiz bo'lsa, qo'ng'iroq qiling: <a href="${SHOP.phoneHref}">${SHOP.phone}</a> yoki <a href="${SHOP.telegram}" target="_blank" rel="noopener">Telegram'ga yozing</a>.</p></div></div></section>`);
}

/* ---------- 404 ---------- */
export function notFoundPage() {
  return shell({ title: "Sahifa topilmadi — Piknic", desc: "Bunday sahifa yo'q.", path: "404.html" },
  `<section class="nf">
  <div class="sheet nf__in">
    <p class="nf__code" aria-hidden="true">404</p>
    <h1 class="h2">Bu so'qmoq hech qayerga olib bormaydi</h1>
    <p>Sahifa topilmadi. Lagerga qaytamiz — yoki katalogdan kerakli anjomni topamiz.</p>
    <div class="empty__ctas">${btnFire("Katalogni ko'rish", "katalog.html")}${btnGhost("Bosh sahifa", "index.html")}</div>
  </div>
  ${ridge("nf__ridge")}
</section>`);
}
