import { head, header, footer, scripts, ridge, icon, art, btnFire, btnGhost, linkArrow, stars, productCard, lbl, cross, SHOP, CATEGORIES, PRODUCTS, PAYMENTS } from "./partials.mjs";
import { VIDEOS, FAQ } from "./data.mjs";

// Orange route over the generated contour map (2D, drawn by clip-path on scroll/arrival)
const ROUTE_A = "M-10 300 C 30 296 52 262 86 270 S 140 246 162 214 S 206 190 232 170 S 262 120 300 112";
const ROUTE_B = "M300 112 C 318 92 330 60 352 48 S 392 26 420 20";
const ROUTE_C = "M232 170 C 262 186 290 222 318 236 S 372 270 420 262";

const mapPanel = (cls = "") => `<div class="topo ${cls}" aria-hidden="true">
  <img class="topo__bg" src="assets/img/topo.svg" alt="" width="960" height="640" decoding="async">
  <i class="topo__grid"></i>
  <svg class="topo__route" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" focusable="false">
    <path d="${ROUTE_A}" data-route/><path d="${ROUTE_B}" data-route/><path class="alt" d="${ROUTE_C}" data-route/>
    <circle class="summit" cx="300" cy="112" r="5"/>
  </svg>
  ${cross("c1")}${cross("c2")}${cross("c3")}${cross("c4")}
  <span class="topo__tag t1">3 309 m</span>
  <span class="topo__tag t2">455 m</span>
</div>`;

export function homePage() {
  const cats = CATEGORIES.map((c, i) => `
      <li class="cat" data-cat-item>
        <a class="cat__link" href="katalog.html?cat=${c.id}">
          <div class="cat__media">${art({ name: c.img, icon: c.icon, alt: c.alt, sizes: "(min-width: 900px) 50vw, 80vw" })}</div>
          <div class="cat__text">
            <span class="cat__num" aria-hidden="true"><b class="wear">0${i + 1}</b><small>/06</small></span>
            <h3 class="cat__name">${c.name}</h3>
            <p class="cat__desc">${c.desc}</p>
            <p class="cat__meta"><span>${c.count}</span><i class="cat__arrow">${icon("arrow")}</i></p>
          </div>
        </a>
      </li>`).join("");

  const legend = CATEGORIES.map((c, i) => `<li data-legend="${i}"><span>0${i + 1}</span>${c.short}</li>`).join("");

  const videos = VIDEOS.map((v, i) => `
      <li class="vcard">
        <button class="vcard__play" type="button" data-video="${v.id}" data-title="${v.title}" aria-label="Videoni ko'rish: ${v.title}">
          ${art({ name: `video-${v.id}`, icon: CATEGORIES.find((c) => c.id === v.cat).icon, ratio: "9/16", w: 720, h: 1280, alt: v.title })}
          <span class="vcard__no" aria-hidden="true">V—0${i + 1}</span>
          <span class="vcard__btn">${icon("play")}</span>
        </button>
        <div class="vcard__meta">
          <h3>${v.title}</h3>
          <a href="${v.product}">Mahsulotga o'tish ${icon("arrowUR")}</a>
        </div>
      </li>`).join("");

  const proofs = [
    ["Instagram", "202 000+", "kuzatuvchi har bir yangi mahsulot sinovini birinchi bo'lib ko'radi.", SHOP.instagram, "Instagram'da ko'rish"],
    ["Sharh-video", "700+", "mahsulot real sharoitda, tahrirsiz sinovda ko'rsatilgan.", SHOP.instagram, "Videolarni ko'rish"],
    ["Uzum Market", "2 000+", "buyurtma bajarilgan, o'rtacha baho — 4.7.", "https://uzum.uz", "Sharhlarni o'qish"],
  ];
  const reviews = proofs.map(([k, v, t, href, cta]) => `
        <figure class="review" data-slide>
          <div class="review__top">${stars(5)}<span class="review__src">${k}</span></div>
          <p class="review__v wear">${v}</p>
          <blockquote><p>${t}</p></blockquote>
          <figcaption><a class="link-arrow" href="${href}" target="_blank" rel="noopener"><span>${cta}</span>${icon("arrowUR")}</a></figcaption>
        </figure>`).join("");

  return `${head({
    title: "Piknic — kemping, piknik va turizm anjomlari do'koni | Toshkent",
    desc: "Palatka, isitgich, gaz plita, power station, kemping mebeli va snowboard. Ochiq narxlar, kafolat, O'zbekiston bo'ylab yetkazib berish.",
    preload: true, schema: true, bodyClass: "home",
  })}
<div class="curtain" aria-hidden="true"><div class="curtain__in"><span class="curtain__word">PIKNIC</span><span class="curtain__meta">Toshkent · 41.32° N 69.24° E</span></div></div>
${header({ over: true })}
<main id="main">

<!-- 1. HERO: the sheet -->
<section class="hero" id="top" data-hero>
  <div class="sheet hero__sheet">
    <div class="hero__mark">
      <p class="hero__word wear" aria-hidden="true" data-hero-word><span>P</span><span>I</span><span>K</span><span>N</span><span>I</span><span>C</span></p>
    </div>
    <div class="hero__claim">
      <h1 class="hero__title" data-hero-title>Tabiatga chiqishga kerak bo'lgan hamma narsa — bir joyda</h1>
    </div>
    <div class="hero__note" data-hero-in>
      <p class="hero__since">2024-yildan beri Toshkentda</p>
      <p class="hero__rate"><b>4.7</b>${stars(5)}<span>600+ xaridor bahosi · Uzum Market</span></p>
    </div>
    <div class="hero__photo" data-hero-photo>
      <div class="hero__photo-in" data-hero-media>
        ${art({ name: "morning", alt: "Tong paytida tog' qirida eshigi ochiq palatka, ortida Tyan-Shan cho'qqilari", ratio: "auto", w: 1493, h: 640, eager: true, icon: "tent", cls: "art--fill" })}
      </div>
      <ul class="hero__list" aria-label="Asosiy yo'nalishlar" data-hero-in>
        <li>Palatka</li><li>Isitgich</li><li>Gaz plita</li><li>Power station</li><li>Snowboard</li>
      </ul>
    </div>
    <div class="hero__map" data-hero-map>${mapPanel()}</div>
    <div class="hero__info">
      <div class="hero__count" data-hero-in>
        <p class="lbl">Bo'limlar</p>
        <p class="hero__num">06</p>
        <p class="hero__range">Palatkadan<br>snowboardgacha</p>
      </div>
      <p class="hero__text" data-hero-in>Palatkadan tortib isitgich, gaz plita, power station va snowboardgacha. Har bir mahsulotni o'zimiz sinab ko'ramiz, videoga olamiz va shundan keyingina sotamiz.</p>
      <div class="hero__ctas" data-hero-in>
        ${btnFire("Katalogni ko'rish", "katalog.html")}
        ${btnGhost("Do'konga kelish", "#dokon")}
      </div>
      <p class="hero__coords" aria-hidden="true">41.32° N<br>69.24° E</p>
    </div>
    <ol class="hero__trust" aria-label="Nega Piknic" data-hero-in>
      <li><span>01</span>${icon("tag")}Narxlar ochiq</li>
      <li><span>02</span>${icon("video")}Videoda sinalgan</li>
      <li><span>03</span>${icon("shield")}Kafolat</li>
      <li><span>04</span>${icon("truck")}Butun O'zbekistonga yetkazish</li>
      <i class="hero__progress" aria-hidden="true"></i>
    </ol>
  </div>
</section>

<!-- 2. NUMBERS -->
<section class="numbers" aria-labelledby="numbers-h">
  <h2 id="numbers-h" class="sr">Piknic raqamlarda</h2>
  <div class="sheet numbers__grid">
    <div class="num" data-reveal>${lbl("Instagram")}<p class="num__v wear"><span data-count="202000" data-suffix="+">202 000+</span></p><p class="num__l">Instagram'dagi obunachilar</p></div>
    <div class="num" data-reveal>${lbl("Uzum Market")}<p class="num__v wear"><span data-count="2000" data-suffix="+">2 000+</span></p><p class="num__l">Uzum Market orqali bajarilgan buyurtmalar</p></div>
    <div class="num" data-reveal>${lbl("Baho")}<p class="num__v wear"><span data-count="4.7" data-decimals="1">4.7</span><i class="num__star">${icon("star")}</i></p><p class="num__l">600+ xaridor bahosi</p></div>
    <div class="num" data-reveal>${lbl("Assortiment")}<p class="num__v wear"><span data-count="500" data-suffix="+">500+</span></p><p class="num__l">turdagi mahsulot</p></div>
  </div>
</section>

<div class="marquee" aria-hidden="true" data-marquee>
  <div class="marquee__track">
    ${Array(2).fill(`<span>Palatka</span><i></i><span>Isitgich</span><i></i><span>Gaz plita</span><i></i><span>Power station</span><i></i><span>Kemping mebeli</span><i></i><span>Termos</span><i></i><span>Termoboks</span><i></i><span>Snowboard</span><i></i>`).join("")}
  </div>
</div>

<!-- 3. ABOUT -->
<section class="about" aria-labelledby="about-h">
  <div class="sheet about__grid">
    <div class="about__media">
      <div class="about__a" data-parallax="-5">${art({ name: "about-1", icon: "tent", alt: "Kanvas ustida tartib bilan terilgan kemping anjomlari", sizes: "(min-width: 900px) 30vw, 70vw" })}<p class="fig">Fig. 01 — Anjomlar tartibda</p></div>
      <div class="about__b" data-parallax="7">${art({ name: "about-2", icon: "care", ratio: "1/1", w: 800, h: 800, alt: "Palatka arqonini tortib bog'layotgan qo'llar" })}<p class="fig">Fig. 02 — Sinov</p></div>
    </div>
    <div class="about__text">
      ${lbl("Biz haqimizda")}
      <h2 id="about-h" class="h2" data-split>Biz tabiatni sevamiz va dam olishingiz qulay bo'lishini istaymiz</h2>
      <p class="about__lead" data-words>Piknic oddiy g'oyadan boshlangan: O'zbekistonda tog'ga, ko'l bo'yiga yoki dala hovliga chiqmoqchi bo'lgan odam kerakli anjomni bir joydan, ishonch bilan sotib olsin.</p>
      <div class="about__cols">
        <p data-reveal>Bugun bizda palatka, isitish uskunalari, gaz plita, power station, kemping mebeli, oshxona anjomlari va qishki sport uchun yuzlab mahsulot bor. Har birini avval o'zimiz tabiatda sinab ko'ramiz. Ishlamasa, sotmaymiz.</p>
        <p data-reveal>Toshkentdagi do'konimizga kelib, mahsulotni ushlab ko'rishingiz mumkin. Viloyatdagi xaridorlarga esa butun O'zbekiston bo'ylab yetkazib beramiz.</p>
      </div>
      <ul class="values">
        <li data-reveal>${icon("tag")}<b>Halollik</b><p>narx va xususiyatlarni ochiq aytamiz</p></li>
        <li data-reveal>${icon("eye")}<b>Sinov</b><p>har bir mahsulotni o'zimiz tekshiramiz</p></li>
        <li data-reveal>${icon("care")}<b>G'amxo'rlik</b><p>sotgandan keyin ham yoningizdamiz</p></li>
      </ul>
      ${linkArrow("Batafsil biz haqimizda", "about.html")}
    </div>
  </div>
</section>

<!-- 4. WHY: a map legend -->
<section class="why" aria-labelledby="why-h">
  <div class="sheet why__grid">
    <header class="why__head">
      ${lbl("6 ta sabab")}
      <h2 id="why-h" class="h2" data-split>Nega 200 mingdan ortiq odam bizni tanlaydi</h2>
      <p class="why__sub" data-reveal>Xaridorlarimiz bizga qayta-qayta qaytishining 6 ta sababi</p>
    </header>
    <article class="why__big why__big--video" data-reveal>
      <span class="why__n">01</span>
      <p class="why__stat"><b class="wear">700+</b><span>sharh-video</span></p>
      <div><h3>${icon("video")}Videoda sinalgan</h3>
      <p>Har bir mahsulot qanday ishlashini sotib olishdan oldin videoda ko'rasiz. Instagram'da 700 dan ortiq sharh-video bor.</p></div>
    </article>
    <article class="why__big why__big--store" data-reveal>
      <span class="why__n">02</span>
      <div class="why__pin" aria-hidden="true">${cross()}<span>Furqat ko'chasi 2</span></div>
      <div><h3>${icon("store")}Jonli do'kon</h3>
      <p>Toshkent, Furqat ko'chasi 2. Kelib, ushlab, ochib ko'ring. Hammasini ko'rsatib, tushuntirib beramiz.</p>
      ${linkArrow("Xaritada ko'rish", "#dokon")}</div>
    </article>
    <ol class="why__list">
      <li data-reveal><span class="why__n">03</span>${icon("truck")}<div><h3>Butun O'zbekistonga yetkazish</h3><p>Samarqand, Farg'ona, Qarshi, Nukus — qaysi shaharda bo'lmang, buyurtmangiz yetib boradi.</p></div></li>
      <li data-reveal><span class="why__n">04</span>${icon("shield")}<div><h3>Kafolat va almashtirish</h3><p>Zavod nuqsoni chiqsa, mahsulotni almashtirib beramiz. Bahslashmaymiz. 14 kun ichida.</p></div></li>
      <li data-reveal><span class="why__n">05</span>${icon("wallet")}<div><h3>Bo'lib to'lash</h3><p>Kerakli anjomni hozir oling, pulini oyma-oy to'lang. Uzum Nasiya orqali.</p></div></li>
      <li data-reveal><span class="why__n">06</span>${icon("chat")}<div><h3>Mutaxassis maslahati</h3><p>Qaysi isitgich chodiringizni isitadi? Power station uyni necha soat ta'minlaydi? Yozing, hisoblab beramiz.</p></div></li>
    </ol>
  </div>
</section>

<!-- 5. CATEGORIES: big moment 2 -->
<section class="cats" aria-labelledby="cats-h" data-cats>
  <div class="cats__pin">
    <div class="sheet cats__head">
      <h2 id="cats-h" class="h2" data-split>Nima kerak bo'lsa — topasiz</h2>
      <ol class="cats__legend" aria-hidden="true">${legend}</ol>
    </div>
    <ul class="cats__list" data-cats-list>${cats}
    </ul>
  </div>
</section>

<!-- 6. BEST SELLERS -->
<section class="best" aria-labelledby="best-h">
  <div class="sheet best__head">
    <h2 id="best-h" class="h2" data-split>Eng ko'p sotib olinadigan mahsulotlar</h2>
    ${linkArrow("Hammasini ko'rish", "katalog.html")}
  </div>
  <div class="sheet">
    <div class="tabs" role="tablist" aria-label="Mahsulot turlari" data-tabs>
      <button role="tab" type="button" aria-selected="true" data-tab="">Hammasi</button>
      <button role="tab" type="button" aria-selected="false" data-tab="isitish">Isitish</button>
      <button role="tab" type="button" aria-selected="false" data-tab="palatka">Palatka</button>
      <button role="tab" type="button" aria-selected="false" data-tab="quvvat">Quvvat</button>
      <button role="tab" type="button" aria-selected="false" data-tab="qishki">Qishki</button>
    </div>
    <div class="grid-products" role="tabpanel" data-tab-panel>
      ${PRODUCTS.map((p) => productCard(p)).join("")}
    </div>
  </div>
</section>

<!-- 7. VIDEOS: big moment 3 -->
<section class="videos" aria-labelledby="videos-h" data-night>
  <div class="videos__pin">
    <div class="sheet videos__head">
      <h2 id="videos-h" class="h2" data-split>Har bir mahsulot — real sinovda</h2>
      <div class="videos__side">
        <p data-reveal>Biz reklama qilmaymiz, ko'rsatamiz. Instagram'dagi 200 mingdan ortiq kuzatuvchimiz shuning uchun bizga ishonadi.</p>
        <a class="btn btn--line-light" href="${SHOP.instagram}" target="_blank" rel="noopener">${icon("instagram")}<span>Instagram'da kuzatish @piknic_uz</span></a>
      </div>
    </div>
    <ul class="videos__row" data-videos-row>${videos}
    </ul>
  </div>
</section>
<dialog class="vdialog" data-vdialog aria-labelledby="vdialog-title">
  <div class="vdialog__in">
    <button class="tool vdialog__close" type="button" data-vdialog-close aria-label="Yopish">${icon("close")}</button>
    <div class="vdialog__media" data-vdialog-media></div>
    <div class="vdialog__text">
      ${lbl("Video tez orada")}
      <h3 id="vdialog-title" data-vdialog-title></h3>
      <p>Bu sinov videosi hozircha Instagram sahifamizda. Saytga tez orada qo'shiladi.</p>
      <a class="btn btn--accent" href="${SHOP.instagram}" target="_blank" rel="noopener"><span>Instagram'da ko'rish</span>${icon("arrowUR")}</a>
    </div>
  </div>
</dialog>

<!-- 8. HOW TO ORDER: three waypoints on one route -->
<section class="steps" aria-labelledby="steps-h">
  <div class="sheet steps__head">
    <h2 id="steps-h" class="h2" data-split>Buyurtma berish — 3 qadam</h2>
    ${lbl("Marshrut · 3 nuqta")}
  </div>
  <div class="sheet steps__track" data-steps>
    <svg class="steps__line" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path data-steps-path d="M0 140 L90 120 L160 132 L250 70 L320 92 L400 40 L470 66 L560 104 L640 86 L720 118 L800 74 L860 50 L930 22 L990 44 L1060 30 L1120 60 L1200 48" vector-effect="non-scaling-stroke"/></svg>
    <ol class="steps__list">
      <li class="step" data-reveal><span class="step__dot"></span><span class="step__n">01</span><h3>Tanlang</h3><p>Katalogdan mahsulotni tanlab, savatga qo'shing</p></li>
      <li class="step" data-reveal><span class="step__dot"></span><span class="step__n">02</span><h3>Rasmiylashtiring</h3><p>Ism, telefon va manzilni yozing. To'lov usulini tanlang</p></li>
      <li class="step" data-reveal><span class="step__dot"></span><span class="step__n">03</span><h3>Qabul qiling</h3><p>Toshkentda 1 kunda, viloyatlarga 2–5 kunda yetkazamiz</p></li>
    </ol>
  </div>
  <div class="sheet paylist" data-reveal><p class="lbl">To'lov usullari</p><ul>${PAYMENTS.map((p) => `<li>${p === "Naqd pul" ? "naqd pul" : p === "Karta" ? "karta" : p}</li>`).join("")}</ul></div>
</section>

<!-- 9. REVIEWS -->
<section class="reviews" aria-labelledby="reviews-h">
  <div class="sheet reviews__grid">
    <div class="reviews__score">
      <h2 id="reviews-h" class="h2" data-split>Xaridorlarimiz nima deydi</h2>
      <div class="score" data-reveal>
        <p class="score__v wear">4.7</p>
        <div>${stars(5)}<p>600+ sharh asosida</p><p class="score__src">Uzum Market</p></div>
      </div>
    </div>
    <div class="slider" data-slider aria-roledescription="karusel" aria-label="Sharhlar">
      <div class="slider__track" data-slider-track>${reviews}
      </div>
      <div class="slider__nav">
        <button class="round" type="button" data-slider-prev aria-label="Oldingi sharh">${icon("arrow", "flip")}</button>
        <p class="slider__count" aria-live="polite"><span data-slider-i>1</span> / 3</p>
        <button class="round" type="button" data-slider-next aria-label="Keyingi sharh">${icon("arrow")}</button>
      </div>
    </div>
  </div>
</section>

<!-- 10. FAQ -->
<section class="faq" aria-labelledby="faq-h">
  <div class="sheet faq__grid">
    <div class="faq__head">
      <h2 id="faq-h" class="h2" data-split>Savollaringiz bormi?</h2>
      ${linkArrow("Barcha savollar", "faq.html")}
    </div>
    <div class="acc">
      ${FAQ.map(([q, a], i) => `<details class="acc__item" ${i === 0 ? "open" : ""} data-reveal><summary><span class="acc__n">0${i + 1}</span><span>${q}</span><i>${icon("plus")}</i></summary><div class="acc__a"><p>${a}</p></div></details>`).join("")}
    </div>
  </div>
</section>

<!-- 11. ADVICE FORM: the one inverted sheet -->
<section class="advice" aria-labelledby="advice-h" id="maslahat">
  <div class="advice__box">
    <img class="advice__topo" src="assets/img/topo-light.svg" alt="" width="960" height="640" loading="lazy" aria-hidden="true">
    <div class="sheet advice__grid">
      <div class="advice__text">
        ${lbl("Bepul maslahat")}
        <h2 id="advice-h" class="advice__title wear" data-split>Qaysi biri sizga mosligini bilmayapsizmi?</h2>
        <p>Raqamingizni qoldiring. Mutaxassisimiz 15 daqiqa ichida qo'ng'iroq qilib, byudjetingiz va sharoitingizga mos variantni taklif qiladi.</p>
      </div>
      <form class="form form--dark" data-lead-form novalidate>
        <div class="field">
          <label for="lead-name">Ismingiz</label>
          <input id="lead-name" name="name" type="text" autocomplete="given-name" required minlength="2">
          <p class="field__err" role="alert">Ismingizni yozing</p>
        </div>
        <div class="field">
          <label for="lead-phone">Telefon</label>
          <div class="phone-input"><span>+998</span><input id="lead-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="90 123 45 67" required data-phone></div>
          <p class="field__err" role="alert">Raqamni to'liq kiriting: 9 ta raqam</p>
        </div>
        <div class="field">
          <label for="lead-topic">Nima qiziqtiradi?</label>
          <div class="select"><select id="lead-topic" name="topic">
            <option>Palatka</option><option>Isitish</option><option>Power station</option><option>Mebel</option><option>Qishki sport</option><option>Boshqa</option>
          </select>${icon("chevron")}</div>
        </div>
        <button class="btn btn--accent btn--block" type="submit" data-magnetic><span>Maslahat olish</span>${icon("arrow")}</button>
        <p class="form__note">Ma'lumotlaringiz faqat siz bilan bog'lanish uchun ishlatiladi</p>
        <div class="form__ok" role="status" hidden>${icon("check")}<p>Rahmat! 15 daqiqa ichida qo'ng'iroq qilamiz</p></div>
      </form>
    </div>
  </div>
</section>

<!-- 12. SHOP & CONTACTS -->
<section class="shop" id="dokon" aria-labelledby="shop-h">
  <div class="sheet shop__grid">
    <div class="shop__photo">${art({ name: "hero-wide", alt: "Ryukzakli sayyoh Tyan-Shan tog'larida qir bo'ylab ko'tarilmoqda", ratio: "auto", w: 2048, h: 1144, cls: "art--fill" })}<p class="fig fig--on">Fig. 03 — Tyan-Shan</p></div>
    <div class="shop__info" data-reveal>
      ${lbl("Do'kon")}
      <h2 id="shop-h" class="h2" data-split>Do'konimizga keling</h2>
      <dl class="contact-list">
        <div><dt>Manzil</dt><dd>${SHOP.address}</dd></div>
        <div><dt>Ish vaqti</dt><dd>${SHOP.hours}</dd></div>
        <div><dt>Telefon</dt><dd><a href="${SHOP.phoneHref}">${SHOP.phone}</a></dd></div>
        <div><dt>Telegram</dt><dd><a href="${SHOP.telegram}" target="_blank" rel="noopener">@piknic_uz</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="${SHOP.instagram}" target="_blank" rel="noopener">@piknic_uz</a></dd></div>
      </dl>
      <div class="shop__ctas">
        <a class="btn btn--accent" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener"><span>Yo'nalish olish</span>${icon("route")}</a>
        <a class="btn btn--line" href="${SHOP.phoneHref}">${icon("phone")}<span>Qo'ng'iroq qilish</span></a>
      </div>
    </div>
    <div class="map" data-map data-q="${SHOP.mapQuery}">
      <div class="map__ph">${mapPanel("topo--quiet")}<p>${icon("pin")}Xarita yuklanmoqda…</p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(SHOP.mapQuery)}" target="_blank" rel="noopener">Google Xaritada ochish</a></div>
    </div>
  </div>
</section>

<!-- 13. SUBSCRIBE -->
<section class="sub" aria-label="Obuna">
  <div class="sheet sub__in">
    <p>Yangi mahsulotlar va chegirmalardan birinchi bo'lib xabardor bo'ling</p>
    <a class="btn btn--ink" href="${SHOP.telegramChannel}" target="_blank" rel="noopener">${icon("telegram")}<span>Telegram kanalga obuna bo'lish</span></a>
  </div>
</section>

</main>
${footer()}
${scripts()}`;
}
