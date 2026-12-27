/* Piknic — site behaviour. Works without GSAP/Lenis; motion is an enhancement. */
(function () {
  "use strict";
  var D = window.PIKNIC || { products: [], videos: [] };
  var html = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var byId = function (id) { return D.products.filter(function (p) { return p.id === +id; })[0]; };
  var fmt = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " soʻm"; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- Storage that survives blocked localStorage ---------- */
  var mem = {};
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("pk-" + k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); } catch (e) { return k in mem ? mem[k] : d; } },
    set: function (k, v) { mem[k] = v; try { localStorage.setItem("pk-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var cart = store.get("cart", {});
  var favs = store.get("favs", []);

  /* ---------- Toast ---------- */
  var toastEl = $("[data-toast]"), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.innerHTML = msg; toastEl.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2800);
  }

  /* ---------- Counts ---------- */
  function cartQty() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function renderCounts(bump) {
    var n = cartQty();
    $$("[data-cart-count]").forEach(function (el) {
      el.textContent = n; el.hidden = n === 0;
      if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    });
    $$("[data-fav-count]").forEach(function (el) { el.textContent = favs.length; el.hidden = favs.length === 0; });
    $$("[data-fav]").forEach(function (b) {
      var on = favs.indexOf(+b.getAttribute("data-fav")) > -1;
      b.setAttribute("aria-pressed", on);
    });
  }

  /* ---------- Add to cart (+ flying dot) ---------- */
  function visibleCartTarget() {
    var t = $$("[data-cart-target]").filter(function (el) { var r = el.getBoundingClientRect(); return r.width && r.height && getComputedStyle(el).display !== "none" && r.bottom > 0; });
    return t[t.length - 1] && window.innerWidth < 768 ? t[t.length - 1] : t[0];
  }
  function flyDot(fromEl) {
    var to = visibleCartTarget();
    if (!to || !fromEl || !html.classList.contains("motion")) return;
    var a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect();
    var dot = document.createElement("span"); dot.className = "fly-dot"; document.body.appendChild(dot);
    var x0 = a.left + a.width / 2 - 7, y0 = a.top + a.height / 2 - 7, x1 = b.left + b.width / 2 - 7, y1 = b.top + b.height / 2 - 7;
    var anim = dot.animate([
      { transform: "translate(" + x0 + "px," + y0 + "px) scale(1)" },
      { transform: "translate(" + (x0 + (x1 - x0) * .5) + "px," + (Math.min(y0, y1) - 80) + "px) scale(1.1)", offset: .5 },
      { transform: "translate(" + x1 + "px," + y1 + "px) scale(.4)", opacity: .6 }
    ], { duration: 700, easing: "cubic-bezier(.5,0,.3,1)" });
    anim.onfinish = function () { dot.remove(); };
  }
  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      var id = +add.getAttribute("data-add"), qtyIn = add.closest(".pdp__buy") && $("[data-qty-input]", add.closest(".pdp__buy"));
      var q = qtyIn ? Math.max(1, Math.min(99, parseInt(qtyIn.value, 10) || 1)) : 1;
      cart[id] = Math.min(99, (cart[id] || 0) + q); store.set("cart", cart);
      flyDot(add); setTimeout(function () { renderCounts(true); }, 600);
      add.classList.add("is-added"); var span = $("span", add), old = span && span.textContent;
      if (span) span.textContent = "Qoʻshildi";
      setTimeout(function () { add.classList.remove("is-added"); if (span) span.textContent = old; }, 1600);
      var p = byId(id); toast((p ? esc(p.name) + " savatga qoʻshildi. " : "Savatga qoʻshildi. ") + '<a href="savat.html">Savatga oʻtish</a>');
      return;
    }
    var fav = e.target.closest("[data-fav]");
    if (fav) {
      var fid = +fav.getAttribute("data-fav"), i = favs.indexOf(fid);
      if (i > -1) favs.splice(i, 1); else favs.push(fid);
      store.set("favs", favs); renderCounts();
      toast(i > -1 ? "Sevimlilardan olib tashlandi" : 'Sevimlilarga qoʻshildi. <a href="sevimlilar.html">Koʻrish</a>');
      if ($("[data-favs-page]")) renderFavs();
      return;
    }
    if (e.target.closest("[data-lang-ru]")) { toast("Rus tilidagi versiya tayyorlanmoqda. Tez orada qoʻshiladi — sabringiz uchun rahmat!"); return; }
    var top = e.target.closest("[data-to-top]");
    if (top) { e.preventDefault(); if (window.__lenis) window.__lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" }); var sk = $(".skip"); if (sk) sk.focus({ preventScroll: true }); }
  });

  /* ---------- Header state ---------- */
  var header = $("[data-header]"), floatEl = $(".float");
  var heroEl = $("[data-hero]");
  function onScroll() {
    var y = window.scrollY;
    if (header && header.classList.contains("header--over")) {
      var lim = 60;
      header.classList.toggle("is-solid", y > lim);
    }
    if (floatEl) floatEl.classList.toggle("show-top", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var footerEl = $(".footer");
  if (floatEl && footerEl && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { floatEl.classList.toggle("is-hidden", en[0].isIntersecting); }, { rootMargin: "0px 0px -40% 0px" }).observe(footerEl);
  }

  var ft = $("[data-float-toggle]");
  if (ft) ft.addEventListener("click", function () { var o = floatEl.classList.toggle("is-open"); ft.setAttribute("aria-expanded", o); });

  /* ---------- Tabbar current ---------- */
  var path = location.pathname.split("/").pop() || "index.html";
  $$(".tabbar a").forEach(function (a) { if (a.getAttribute("href") === path) a.setAttribute("aria-current", "page"); });

  /* ---------- Overlays: menu + search ---------- */
  var lastFocus;
  function openLayer(el, focusSel) {
    lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();
    var f = focusSel ? $(focusSel, el) : $("button, a, input", el); if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function closeLayer(el) {
    el.hidden = true; document.body.style.overflow = "";
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  var menu = $("[data-menu]"), menuBtn = $("[data-menu-open]");
  if (menu && menuBtn) {
    menuBtn.addEventListener("click", function () { menuBtn.setAttribute("aria-expanded", "true"); openLayer(menu, "[data-menu-close]"); });
    $("[data-menu-close]", menu).addEventListener("click", function () { menuBtn.setAttribute("aria-expanded", "false"); closeLayer(menu); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { if (a.getAttribute("href").charAt(0) === "#") { menuBtn.setAttribute("aria-expanded", "false"); closeLayer(menu); } }); });
  }
  var search = $("[data-search]"), sIn = $("[data-search-input]"), sRes = $("[data-search-results]");
  function renderSearch() {
    var q = (sIn.value || "").trim().toLowerCase();
    if (!q) { sRes.innerHTML = ""; return; }
    var hits = D.products.filter(function (p) { return (p.name + " " + p.catName).toLowerCase().indexOf(q) > -1; });
    sRes.innerHTML = hits.length ? hits.map(function (p) { return '<li><a href="product-' + p.slug + '.html"><span>' + esc(p.name) + '</span><b>' + p.priceText + "</b></a></li>"; }).join("")
      : '<li class="muted">Hech narsa topilmadi. Enter bosing — katalogda qidiramiz.</li>';
  }
  if (search) {
    $$("[data-search-open]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openLayer(search, "[data-search-input]"); }); });
    $("[data-search-close]", search).addEventListener("click", function () { closeLayer(search); });
    search.addEventListener("click", function (e) { if (e.target === search) closeLayer(search); });
    sIn.addEventListener("input", renderSearch);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (search && !search.hidden) closeLayer(search);
    if (menu && !menu.hidden) { menuBtn.setAttribute("aria-expanded", "false"); closeLayer(menu); }
  });

  /* ---------- Best-seller tabs ---------- */
  var tabs = $("[data-tabs]");
  if (tabs) {
    var tabBtns = $$("[data-tab]", tabs), panel = $("[data-tab-panel]");
    function selectTab(btn) {
      var t = btn.getAttribute("data-tab");
      tabBtns.forEach(function (b) { b.setAttribute("aria-selected", b === btn); b.tabIndex = b === btn ? 0 : -1; });
      $$("[data-product]", panel).forEach(function (c) { c.classList.toggle("is-out", !!t && c.getAttribute("data-tab") !== t); });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
    tabBtns.forEach(function (b, i) {
      b.tabIndex = i ? -1 : 0;
      b.addEventListener("click", function () { selectTab(b); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
        var n = tabBtns[(i + d + tabBtns.length) % tabBtns.length]; n.focus(); selectTab(n);
      });
    });
  }

  /* ---------- Catalog filters ---------- */
  var catalog = $("[data-catalog]");
  if (catalog) {
    var grid = $("[data-catalog-grid]"), cards = $$("[data-product]", grid), fq = $("[data-f-q]"), fp = $("[data-f-price]"), fs = $("[data-f-sort]");
    var params = new URLSearchParams(location.search);
    if (params.get("q")) fq.value = params.get("q");
    var pc = params.get("cat"); if (pc) { var r = $('input[name="cat"][value="' + pc + '"]', catalog); if (r) r.checked = true; }
    if (location.hash === "#qidiruv") setTimeout(function () { fq.focus(); }, 100);
    function apply() {
      var q = fq.value.trim().toLowerCase(), cat = ($('input[name="cat"]:checked', catalog) || {}).value || "", pr = fp.value ? fp.value.split("-").map(Number) : null, n = 0;
      cards.forEach(function (c) {
        var price = +c.getAttribute("data-price");
        var ok = (!q || c.getAttribute("data-name").toLowerCase().indexOf(q) > -1) && (!cat || c.getAttribute("data-cat") === cat) && (!pr || (price >= pr[0] && price <= pr[1]));
        c.classList.toggle("is-out", !ok); if (ok) n++;
      });
      var s = fs.value, sorted = cards.slice().sort(function (a, b) {
        if (s === "asc") return a.getAttribute("data-price") - b.getAttribute("data-price");
        if (s === "desc") return b.getAttribute("data-price") - a.getAttribute("data-price");
        if (s === "name") return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"), "uz");
        return a.getAttribute("data-id") - b.getAttribute("data-id");
      });
      sorted.forEach(function (c) { grid.appendChild(c); });
      $("[data-f-count]").textContent = n;
      $("[data-catalog-empty]").hidden = n > 0; grid.hidden = n === 0;
      var u = new URLSearchParams(); if (cat) u.set("cat", cat); if (q) u.set("q", q);
      try { history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "")); } catch (e) {}
    }
    catalog.addEventListener("input", apply); catalog.addEventListener("change", apply);
    $("[data-f-reset]").addEventListener("click", function () { fq.value = ""; fp.value = ""; fs.value = "pop"; $('input[name="cat"][value=""]', catalog).checked = true; apply(); });
    apply();
  }

  /* ---------- Favorites page ---------- */
  function renderFavs() {
    var g = $("[data-favs-grid]"); if (!g) return; var n = 0;
    $$("[data-product]", g).forEach(function (c) { var on = favs.indexOf(+c.getAttribute("data-id")) > -1; c.hidden = !on; if (on) n++; });
    g.hidden = n === 0; $("[data-favs-empty]").hidden = n > 0;
  }
  renderFavs();

  /* ---------- Product page: gallery + qty ---------- */
  var gal = $("[data-gallery]");
  if (gal) {
    var slides = $$("[data-g-slide]", gal), thumbs = $$("[data-g-thumb]", gal);
    thumbs.forEach(function (t) { t.addEventListener("click", function () {
      var i = +t.getAttribute("data-g-thumb");
      slides.forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
      thumbs.forEach(function (x, k) { x.classList.toggle("is-on", k === i); x.setAttribute("aria-pressed", k === i); });
    }); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-qty-minus],[data-qty-plus]"); if (!b || b.closest("[data-cart-list]")) return;
    var inp = $("[data-qty-input]", b.closest("[data-qty]"));
    inp.value = Math.max(1, Math.min(99, (parseInt(inp.value, 10) || 1) + (b.hasAttribute("data-qty-plus") ? 1 : -1)));
  });

  /* ---------- Phone mask (+998 XX XXX XX XX) ---------- */
  function maskPhone(v) {
    var d = v.replace(/\D/g, ""); if (d.indexOf("998") === 0 && d.length > 9) d = d.slice(3); d = d.slice(0, 9);
    var out = d.slice(0, 2); if (d.length > 2) out += " " + d.slice(2, 5); if (d.length > 5) out += " " + d.slice(5, 7); if (d.length > 7) out += " " + d.slice(7, 9);
    return out;
  }
  $$("[data-phone]").forEach(function (i) { i.addEventListener("input", function () { i.value = maskPhone(i.value); }); });
  var phoneOk = function (v) { return v.replace(/\D/g, "").length === 9; };

  function validate(form) {
    var ok = true, first;
    $$("[required]", form).forEach(function (inp) {
      var f = inp.closest(".field"), good = inp.hasAttribute("data-phone") ? phoneOk(inp.value) : inp.value.trim().length >= (+inp.getAttribute("minlength") || 1);
      f.classList.toggle("is-error", !good); inp.setAttribute("aria-invalid", !good);
      if (!good && !first) first = inp; if (!good) ok = false;
    });
    if (first) first.focus();
    return ok;
  }
  $$("[data-lead-form] [required], [data-checkout] [required]").forEach(function (inp) {
    inp.addEventListener("input", function () { var f = inp.closest(".field"); if (f.classList.contains("is-error")) { f.classList.remove("is-error"); inp.removeAttribute("aria-invalid"); } });
  });

  /* Lead form — sending is not connected yet; shows success locally */
  var lead = $("[data-lead-form]");
  if (lead) lead.addEventListener("submit", function (e) {
    e.preventDefault(); if (!validate(lead)) return;
    var btn = $("button[type=submit]", lead); btn.classList.add("is-loading"); btn.setAttribute("aria-busy", "true");
    setTimeout(function () {
      btn.classList.remove("is-loading"); btn.removeAttribute("aria-busy");
      $$(".field, button[type=submit], .form__note", lead).forEach(function (el) { el.hidden = true; });
      var ok = $(".form__ok", lead); ok.hidden = false; ok.setAttribute("tabindex", "-1"); ok.focus();
    }, 700);
  });

  /* ---------- Cart page ---------- */
  var cartPage = $("[data-cart-page]");
  function renderCart() {
    if (!cartPage) return;
    var list = $("[data-cart-list]"), ids = Object.keys(cart).filter(function (id) { return byId(id); }), sum = 0;
    list.innerHTML = ids.map(function (id) {
      var p = byId(id), q = cart[id]; sum += p.price * q;
      return '<li class="citem" data-id="' + id + '"><a class="citem__img" href="product-' + p.slug + '.html" tabindex="-1" aria-hidden="true"><div class="art art--sand" style="aspect-ratio:1/1"><img src="' + p.img + '" alt="" width="200" height="200" loading="lazy" onerror="this.remove()"></div></a>' +
        '<div><a class="citem__name" href="product-' + p.slug + '.html">' + esc(p.name) + '</a><p class="citem__unit">' + p.priceText + ' / dona</p>' +
        '<div class="citem__ctrl"><div class="qty"><button type="button" data-c-minus aria-label="Kamaytirish"><svg class="ico" viewBox="0 0 24 24"><path d="M5 12h14"/></svg></button><input type="number" min="1" max="99" value="' + q + '" aria-label="Soni: ' + esc(p.name) + '" data-c-qty><button type="button" data-c-plus aria-label="Koʻpaytirish"><svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>' +
        '<button class="citem__rm" type="button" data-c-rm aria-label="Oʻchirish: ' + esc(p.name) + '"><svg class="ico" viewBox="0 0 24 24"><path d="M5 7h14M10 7V4.8h4V7M6.5 7l.9 12.2h9.2L17.5 7"/></svg></button></div></div>' +
        '<p class="citem__sum">' + fmt(p.price * q) + "</p></li>";
    }).join("");
    var n = cartQty();
    $("[data-cart-full]").hidden = ids.length === 0; $("[data-cart-empty]").hidden = ids.length > 0 || !$("[data-cart-done]").hidden;
    $("[data-cart-qty]").textContent = n; $("[data-cart-subtotal]").textContent = fmt(sum); $("[data-cart-total]").textContent = fmt(sum);
  }
  if (cartPage) {
    var prof = store.get("profile", {});
    var co = $("[data-checkout]");
    ["name", "phone", "address"].forEach(function (k) { if (prof[k] && co.elements[k]) co.elements[k].value = prof[k]; });
    cartPage.addEventListener("click", function (e) {
      var li = e.target.closest(".citem"); if (!li) return; var id = li.getAttribute("data-id");
      if (e.target.closest("[data-c-rm]")) { delete cart[id]; }
      else if (e.target.closest("[data-c-plus]")) cart[id] = Math.min(99, cart[id] + 1);
      else if (e.target.closest("[data-c-minus]")) cart[id] = Math.max(1, cart[id] - 1);
      else return;
      store.set("cart", cart); renderCart(); renderCounts();
      var again = $('.citem[data-id="' + id + '"] ' + (e.target.closest("[data-c-plus]") ? "[data-c-plus]" : "[data-c-minus]")); if (again) again.focus();
    });
    cartPage.addEventListener("change", function (e) {
      if (!e.target.matches("[data-c-qty]")) return; var id = e.target.closest(".citem").getAttribute("data-id");
      cart[id] = Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1)); store.set("cart", cart); renderCart(); renderCounts();
    });
    co.addEventListener("submit", function (e) {
      e.preventDefault(); if (!validate(co)) return;
      var btn = $("button[type=submit]", co); btn.classList.add("is-loading");
      setTimeout(function () {
        var id = "PK-" + Date.now().toString().slice(-6), sum = 0, items = Object.keys(cart).map(function (k) { var p = byId(k); sum += p.price * cart[k]; return p.name + " × " + cart[k]; });
        var orders = store.get("orders", []); orders.unshift({ id: id, date: new Date().toLocaleDateString("uz-UZ"), items: items, total: fmt(sum), pay: co.elements.pay.value });
        store.set("orders", orders.slice(0, 20));
        store.set("profile", { name: co.elements.name.value, phone: co.elements.phone.value, address: co.elements.address.value });
        cart = {}; store.set("cart", cart); renderCounts();
        btn.classList.remove("is-loading");
        $("[data-order-id]").textContent = id; $("[data-cart-full]").hidden = true; $("[data-cart-empty]").hidden = true;
        var done = $("[data-cart-done]"); done.hidden = false; done.focus(); window.scrollTo(0, 0);
      }, 800);
    });
    renderCart();
  }

  /* ---------- Profile ---------- */
  var pf = $("[data-profile-form]");
  if (pf) {
    var pr = store.get("profile", {});
    ["name", "phone", "address"].forEach(function (k) { if (pr[k]) pf.elements[k].value = pr[k]; });
    pf.addEventListener("submit", function (e) {
      e.preventDefault();
      store.set("profile", { name: pf.elements.name.value, phone: pf.elements.phone.value, address: pf.elements.address.value });
      toast("Ma’lumotlar shu brauzerda saqlandi");
    });
    var orders = store.get("orders", []), ol = $("[data-orders]");
    ol.innerHTML = orders.map(function (o) { return "<li><b>" + esc(o.id) + " · " + esc(o.total) + "</b><span>" + esc(o.date) + " · " + esc(o.pay) + "</span><span>" + o.items.map(esc).join(", ") + "</span></li>"; }).join("");
    $("[data-orders-empty]").hidden = orders.length > 0;
  }

  /* ---------- Reviews slider ---------- */
  var slider = $("[data-slider]");
  if (slider) {
    var track = $("[data-slider-track]", slider), sl = $$("[data-slide]", slider), idx = $("[data-slider-i]", slider);
    var cur = function () { var w = sl[0].offsetWidth + 16; return Math.round(track.scrollLeft / w); };
    var go = function (d) { var i = Math.max(0, Math.min(sl.length - 1, cur() + d)); track.scrollTo({ left: sl[i].offsetLeft - track.offsetLeft, behavior: "smooth" }); };
    $("[data-slider-prev]", slider).addEventListener("click", function () { go(-1); });
    $("[data-slider-next]", slider).addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", function () { idx.textContent = Math.min(sl.length, cur() + 1); }, { passive: true });
  }

  /* ---------- Video dialog ---------- */
  var vd = $("[data-vdialog]");
  if (vd) {
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-video]"); if (!b) return;
      $("[data-vdialog-title]", vd).textContent = b.getAttribute("data-title");
      var art = $(".art", b); $("[data-vdialog-media]", vd).innerHTML = art ? art.outerHTML : "";
      if (vd.showModal) vd.showModal(); else vd.setAttribute("open", "");
    });
    $("[data-vdialog-close]", vd).addEventListener("click", function () { vd.close ? vd.close() : vd.removeAttribute("open"); });
    vd.addEventListener("click", function (e) { if (e.target === vd) vd.close(); });
  }

  /* ---------- Map: load only when near ---------- */
  $$("[data-map]").forEach(function (m) {
    var load = function () {
      if (m.querySelector("iframe")) return;
      var f = document.createElement("iframe");
      f.src = "https://www.google.com/maps?q=" + encodeURIComponent(m.getAttribute("data-q")) + "&z=16&output=embed";
      f.title = "Piknic doʻkoni xaritada"; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
      m.appendChild(f);
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { load(); io.disconnect(); } }, { rootMargin: "600px 0px" });
      io.observe(m);
    } else load();
  });

  renderCounts();

  /* =====================================================
     MOTION — only with GSAP and without reduced motion
     ===================================================== */
  function initMotion() {
    var gsap = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText;
    if (!gsap || !ST || !html.classList.contains("motion")) { html.classList.remove("motion", "intro"); return; }
    gsap.registerPlugin(ST); if (Split) gsap.registerPlugin(Split);

    /* Lenis (optional) */
    try {
      if (window.Lenis) {
        var lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
        window.__lenis = lenis; lenis.on("scroll", ST.update);
        gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
        $$('a[href^="#"]').forEach(function (a) { a.addEventListener("click", function (e) { var id = a.getAttribute("href"); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -70 }); } }); });
      }
    } catch (e) { window.__lenis = null; }

    var splitLines = function (el) {
      if (!Split) return [el];
      var s = Split.create(el, { type: "lines", mask: "lines", linesClass: "line" }); return s.lines;
    };

    /* 1. Hero arrival: curtain, wordmark letters rise, claim by line, route draws */
    var hero = $("[data-hero]");
    if (hero) {
      var title = $("[data-hero-title]"), lines = splitLines(title);
      gsap.set(title, { visibility: "visible" });
      var intro = html.classList.contains("intro"), tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (intro) {
        try { sessionStorage.setItem("pk-intro", "1"); } catch (e) {}
        tl.from(".curtain__word, .curtain__meta", { opacity: 0, y: 14, duration: .45, stagger: .08, ease: "power3.out" }, 0)
          .to(".curtain", { clipPath: "inset(0% 0% 100% 0%)", duration: .75, ease: "expo.inOut", onComplete: function () { html.classList.remove("intro"); } }, .35);
      }
      var t0 = intro ? .7 : .1;
      var word = $("[data-hero-word]");
      if (word) { gsap.set(word, { overflow: "hidden" }); tl.from($$("span", word), { yPercent: 105, duration: 1.1, stagger: .055 }, t0); }
      tl.from(lines, { yPercent: 110, duration: 1.0, stagger: .08 }, t0 + .2)
        .fromTo("[data-hero-photo]", { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }, t0 + .05)
        .fromTo("[data-hero-map]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }, t0 + .15)
        .fromTo("[data-hero-map] .topo__route", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power2.inOut" }, t0 + .7)
        .to("[data-hero-in]", { opacity: 1, duration: .8, stagger: .08, ease: "power3.out" }, t0 + .35)
        .from("[data-hero-in]", { y: 24, duration: .8, stagger: .08, ease: "power3.out" }, t0 + .35)
        .from(".hero__progress", { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: "power2.inOut" }, t0 + .9);
      var st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-media]", { yPercent: 9, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-map] .topo__bg", { yPercent: -5, scale: 1.04, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-word]", { yPercent: 14, ease: "none", scrollTrigger: st });
    } else { html.classList.remove("intro"); }

    /* Headings by line */
    $$("[data-split]").forEach(function (el) {
      var l = splitLines(el);
      gsap.from(l, { yPercent: 110, duration: 1.0, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });

    /* Blocks */
    var rev = $$("[data-reveal]");
    gsap.set(rev, { opacity: 0, y: 24 });
    ST.batch(rev, { start: "top 90%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .08 }); } });

    /* Counters (final value already in HTML) */
    $$("[data-count]").forEach(function (el) {
      var end = parseFloat(el.getAttribute("data-count")), dec = +(el.getAttribute("data-decimals") || 0), suf = el.getAttribute("data-suffix") || "", o = { v: 0 };
      var out = function (v) { return (dec ? v.toFixed(dec) : String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")) + suf; };
      ST.create({ trigger: el, start: "top 90%", once: true, onEnter: function () {
        gsap.to(o, { v: end, duration: 1.6, ease: "power3.out", onUpdate: function () { el.textContent = out(o.v); } });
      } });
    });

    /* About: first sentence brightens word by word */
    $$("[data-words]").forEach(function (el) {
      var words = Split ? Split.create(el, { type: "words" }).words : [];
      if (!words.length) return;
      gsap.fromTo(words, { opacity: .18 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true } });
    });

    /* Parallax on overlapping photos */
    $$("[data-parallax]").forEach(function (el) {
      gsap.fromTo(el, { yPercent: -+el.getAttribute("data-parallax") }, { yPercent: +el.getAttribute("data-parallax"), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* Marquee speeds up with scroll velocity */
    var mq = $("[data-marquee] .marquee__track");
    if (mq && mq.getAnimations) {
      var an = mq.getAnimations()[0], boost = 1;
      ST.create({ trigger: mq, start: "top bottom", end: "bottom top", onUpdate: function (s) { boost = 1 + Math.min(Math.abs(s.getVelocity()) / 600, 4); } });
      gsap.ticker.add(function () { boost += (1 - boost) * .06; if (an) an.playbackRate = boost; });
    }

    var headH = function () { var h = $("[data-header]"); return h ? h.offsetHeight : 0; };
    var mm = gsap.matchMedia();

    /* 2. Packing for the trip — pinned categories (desktop only) */
    var cats = $("[data-cats]");
    if (cats) mm.add("(min-width: 900px)", function () {
      var items = $$("[data-cat-item]", cats), num = $("[data-cat-num]", cats), legend = $$("[data-legend]", cats);
      if (legend[0]) legend[0].classList.add("is-on");
      cats.classList.add("cats--pinned");
      items.forEach(function (it, i) {
        it.style.zIndex = i + 1;
        if (i) { gsap.set($(".cat__media", it), { clipPath: "inset(100% 0% 0% 0% round 0px)" }); gsap.set($(".cat__text", it), { opacity: 0, y: 30 }); }
        else gsap.set($(".cat__media", it), { clipPath: "inset(0% 0% 0% 0% round 0px)" });
      });
      items[0].classList.add("is-active");
      var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
        trigger: cats, start: function () { return "top " + headH() + "px"; }, end: "+=" + (items.length - 1) * 75 + "%", pin: $(".cats__pin", cats), scrub: .6, invalidateOnRefresh: true,
        snap: { snapTo: 1 / (items.length - 1), duration: { min: .2, max: .6 }, ease: "power2.inOut", delay: .05 },
        onUpdate: function (s) {
          var a = Math.min(items.length - 1, Math.round(s.progress * (items.length - 1)));
          items.forEach(function (it, i) { it.classList.toggle("is-active", i === a); });
          if (num) num.textContent = "0" + (a + 1);
          legend.forEach(function (l, i) { l.classList.toggle("is-on", i === a); });
        }
      } });
      items.forEach(function (it, i) {
        if (!i) return;
        var prev = items[i - 1];
        tl.to($(".cat__media", it), { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, i - 1)
          .fromTo($(".cat__media .art", it), { scale: 1.15 }, { scale: 1, duration: 1, ease: "power2.out" }, i - 1)
          .to($(".cat__text", prev), { opacity: 0, y: -30, duration: .4 }, i - 1)
          .to($(".cat__text", it), { opacity: 1, y: 0, duration: .45 }, i - .55);
      });
      return function () {
        cats.classList.remove("cats--pinned");
        legend.forEach(function (l) { l.classList.remove("is-on"); });
        items.forEach(function (it) { it.style.zIndex = ""; it.classList.remove("is-active"); gsap.set([$(".cat__media", it), $(".cat__text", it), $(".cat__media .art", it)], { clearProps: "all" }); });
      };
    });

    /* 3. Nightfall — sand to night + sideways row */
    var vids = $("[data-night]");
    if (vids) {
      var veil = document.createElement("div"); veil.className = "videos__veil"; veil.setAttribute("aria-hidden", "true"); vids.prepend(veil);
      gsap.fromTo(veil, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { trigger: vids, start: "top 85%", end: "top 25%", scrub: true } });
      mm.add("(min-width: 900px)", function () {
        var row = $("[data-videos-row]", vids);
        vids.classList.add("videos--pinned");
        var dist = function () { return Math.max(0, row.scrollWidth - window.innerWidth); };
        gsap.to(row, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: vids, start: function () { return "top " + headH() + "px"; }, end: function () { return "+=" + dist(); }, pin: $(".videos__pin", vids), scrub: .6, invalidateOnRefresh: true } });
        return function () { vids.classList.remove("videos--pinned"); gsap.set(row, { clearProps: "transform" }); };
      });
    }

    /* Steps: the route draws with the scroll (clip-path only) */
    var sp = $(".steps__line");
    if (sp) {
      gsap.fromTo(sp, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 80%", end: "bottom 65%", scrub: true } });
      gsap.from(".step__dot", { scale: 0, duration: .6, stagger: .25, ease: "back.out(2)", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", once: true } });
    }

    /* Magnetic main buttons — mouse only */
    if (matchMedia("(pointer: fine)").matches) {
      $$("[data-magnetic]").forEach(function (b) {
        var xTo = gsap.quickTo(b, "x", { duration: .5, ease: "power3.out" }), yTo = gsap.quickTo(b, "y", { duration: .5, ease: "power3.out" });
        b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .18); yTo((e.clientY - r.top - r.height / 2) * .3); });
        b.addEventListener("pointerleave", function () { xTo(0); yTo(0); });
      });
    }

    window.addEventListener("load", function () { ST.refresh(); });
  }

  var boot = function () {
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(initMotion, initMotion); else initMotion();
  };
  boot();
})();
