// Single source of truth for shop facts, categories and products.
export const SHOP = {
  name: "Piknic",
  phone: "+998 55 588 84 44",
  phoneHref: "tel:+998555888444",
  address: "Toshkent, Shayxontohur tumani, Furqat ko'chasi 2",
  addressShort: "Toshkent, Furqat ko'chasi 2",
  hours: "Har kuni 09:00 — 21:00",
  telegram: "https://t.me/piknic_uz",
  telegramChannel: "https://t.me/piknic_uz",
  instagram: "https://instagram.com/piknic_uz",
  handle: "@piknic_uz",
  mapQuery: "Furqat 2, Shayxontohur, Toshkent",
  url: "https://piknic.uz",
};

// count: only the first was supplied; others stay as placeholders
export const CATEGORIES = [
  { id: "tents", name: "Palatka va chodirlar", short: "Palatkalar", desc: "Sayohat chodirlari, havoli chodirlar va ular uchun anjomlar", count: "45 mahsulot", img: "cat-tents", icon: "tent", alt: "Tong paytida tog' qirida eshigi ochiq palatka" },
  { id: "heating", name: "Isitish va gaz uskunalari", short: "Isitish", desc: "Isitgich, gaz plita, gorelka", count: "Katalogni ko'rish", img: "cat-heating", icon: "flame", alt: "Sovuq tongda choynakli ko'chma gaz plita" },
  { id: "power", name: "Quvvat va yoritish", short: "Quvvat", desc: "Power station, power bank, chiroq, fonar", count: "Katalogni ko'rish", img: "cat-power", icon: "bolt", alt: "Kechasi kemping stolini yoritayotgan power station va chiroq" },
  { id: "furniture", name: "Kemping mebeli", short: "Mebel", desc: "Stul, stol, raskladushka, matras", count: "Katalogni ko'rish", img: "cat-furniture", icon: "chair", alt: "Tog' ko'li bo'yida ikkita yig'ma stul va past stol" },
  { id: "kitchen", name: "Oshxona anjomlari", short: "Oshxona", desc: "Termos, idishlar, termoboks, choynak", count: "Katalogni ko'rish", img: "cat-kitchen", icon: "mug", alt: "Taxta ustida termos, emal krujkalar va termoboks" },
  { id: "winter", name: "Qishki sport va kiyim", short: "Qishki sport", desc: "Snowboard, ko'zoynak, balaklava, kiyim", count: "Katalogni ko'rish", img: "cat-winter", icon: "snow", alt: "Yangi qorda turgan snowboard va unga osilgan ko'zoynak" },
];

// tab: which best-seller tab the product belongs to (null = only "Hammasi")
export const PRODUCTS = [
  { id: 1, slug: "havoli-chodir-3-4", name: "Havoli chodir 3/4, 600D", price: 8950000, cat: "tents", tab: "palatka", badge: "Yangi" },
  { id: 2, slug: "sayohat-chodiri-2-3", name: "Sayohat chodiri 2–3 kishilik", price: 620000, cat: "tents", tab: "palatka" },
  { id: 3, slug: "havoli-matras", name: "Havoli matras, 5-avlod nasosi bilan", price: 296990, old: 499990, cat: "furniture", tab: null, badge: "−40%", rating: 4.6, reviews: 179 },
  { id: 4, slug: "gaz-plita", name: "Ko'chma sayyohlik gaz plitasi", price: 850000, cat: "heating", tab: "isitish" },
  { id: 5, slug: "avtomuzlatgich-alpicool-cx-30", name: "Avtomuzlatgich Alpicool CX-30", price: 4000000, cat: "kitchen", tab: null },
  { id: 6, slug: "termoboks", name: "Termoboks", price: 1050000, cat: "kitchen", tab: null },
  { id: 7, slug: "kemping-chirogi", name: "Kemping chirog'i", price: 179000, cat: "power", tab: "quvvat" },
  { id: 8, slug: "snowboard-kozoynagi", name: "Snowboard ko'zoynagi", price: 350000, cat: "winter", tab: "qishki" },
];

export const VIDEOS = [
  { id: 1, title: "Avtonom isitgich chodirda", cat: "heating", product: "katalog.html?cat=heating" },
  { id: 2, title: "Power station 5000W sinovi", cat: "power", product: "katalog.html?cat=power" },
  { id: 3, title: "Gaz plita 25 000W", cat: "heating", product: "product-gaz-plita.html" },
  { id: 4, title: "Havoli chodir 2 daqiqada", cat: "tents", product: "product-havoli-chodir-3-4.html" },
  { id: 5, title: "Snowboard to'plami", cat: "winter", product: "katalog.html?cat=winter" },
];

export const FAQ = [
  ["Viloyatlarga yetkazib berasizlarmi?", "Ha, O'zbekistonning barcha viloyatlariga. Muddati 2–5 kun, narxi manzilga bog'liq."],
  ["Mahsulotni oldin ko'rsam bo'ladimi?", "Albatta. Toshkent, Furqat ko'chasi 2, har kuni 09:00–21:00. Har bir mahsulot videosi esa saytda va Instagram'da bor."],
  ["Bo'lib to'lash bormi?", "Ha, Uzum Nasiya orqali 3, 6 yoki 12 oyga."],
  ["Mahsulot nosoz chiqsa nima bo'ladi?", "Zavod nuqsoni bo'lsa, 14 kun ichida almashtirib beramiz yoki pulini qaytaramiz."],
  ["Qaysi isitgich yoki chodir menga mos ekanini qanday bilaman?", "Telegram'ga yozing yoki qo'ng'iroq qiling. Sharoitingizni so'rab, mos modelni tavsiya qilamiz."],
];

export const PAYMENTS = ["Click", "Payme", "Uzum Nasiya", "Naqd pul", "Karta"];

export const fmtPrice = (n) => n.toLocaleString("en-US").replace(/,/g, " ") + " so'm";
// installment line: 12 months via Uzum Nasiya, rounded up to 1 000
export const monthly = (n) => fmtPrice(Math.ceil(n / 12 / 1000) * 1000);
export const catById = (id) => CATEGORIES.find((c) => c.id === id);
