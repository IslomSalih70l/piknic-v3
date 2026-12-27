# Piknic v3: dizayn tizimi

**Namuna:** Dribbble, "Website – Cairn Topographic Hiking Maps" (Damon D.). Undan faqat dizayn
mantig'i olindi. Cairn nomi, logotipi, kontenti va xarita mavzusidagi matnlar olinmadi.

## Imzo (namunani tanitadigan 2 narsa)
1. **Xarita varag'i.** Sahifa ingichka 1px chiziqlar bilan kataklarga bo'lingan: bosma xarita
   varag'iga o'xshaydi. Har bir katakda kichik monospace yozuv bor, uning tepasida 16×2px
   to'q sariq chiziqcha turadi.
2. **Bosma qora sarlavha.** Juda katta, og'ir (900), zich grotesk harflar. Ustida bosma
   yeyilishi bor: `wear.webp` maskasi.

Ikkinchi darajali belgilar: topografik kontur xarita (`topo.svg`, build vaqtida generatsiya
qilinadi), to'q sariq marshrut chizig'i, `+` nishon belgilari, balandlik yozuvlari (mono),
oq-qora donador fotosuratlar, pastdagi `01 02 03 04` sahifalash.

**Piknic motivi.** Ridgeline, ya'ni tog' konturi, kontur chiziqlari bilan bir xil 1px
qalinlikda chiziladi. Faqat "Buyurtma — 3 qadam" bo'limida (to'q sariq marshrut sifatida)
va footerda ishlatiladi.

## Ranglar (r1.png piksellaridan olingan)
| Token | Hex | Vazifa | Ulush |
|---|---|---|---|
| `--paper` | `#D6D0C5` | asosiy fon (olingan) | ≈ 58% |
| `--paper-hi` | `#DDD8CF` | ko'tarilgan sirt, maydon, karta rasmi (olingan) | ≈ 8% |
| `--paper-lo` | `#C8C4BC` | ikkinchi fon, hover (olingan) | ≈ 4% |
| `--ink` | `#1F1E1C` | matn, sarlavha, chiziq, qora tugma (olingan) | ≈ 18% |
| `--ink-deep` | `#111110` | to'q bo'limlar: video, maslahat (olingan) | ≈ 8% |
| `--graphite` | `#504D49` | ikkinchi darajali matn (olingan, fotoning soyasi) | — |
| `--stone` | `#B6B2AA` | kontur, sokin chegaralar (olingan, xarita kulrangi) | — |
| `--accent` | `#ED5A0B` | marshrut, chiziqcha, nishon, katta raqam grafikasi (olingan) | ≤ 3% |
| `--accent-deep` | `#B5440F` | to'q sariq tugma foni, to'q sariq **matn** (AA uchun; olingan `#BD4B12` dan ozgina to'qroq; *hosila*) | ≤ 2% |
| `--rule` | `#8F8A82` | 1px kataklar chizig'i (ink 45% + paper; *hosila*) | — |
| `--on-accent` | `#F4F1EC` | to'q sariq ustidagi matn (paper'dan; *hosila*) | — |

Kontrastlar: ink/paper 12.6:1, graphite/paper 5.4:1, on-accent/accent-deep 4.8:1,
accent-deep/paper 3.6:1 (faqat ≥ 24px matn uchun). Toza `#ED5A0B` hech qachon matn uchun
ishlatilmaydi.

## Tipografiya
- **Archivo** (variable: wdth 62–125, wght 100–900):
  - Display: wght 900, wdth 100, UPPERCASE, lh .8, ls −.02em, wear maskasi bilan.
  - Sarlavha ovozi ("Know your ground." uslubi): wght 400, wdth 75, lh 1.02, ls −.01em.
  - Matn: wght 400, wdth 100, 1rem / 1.55.
- **IBM Plex Mono** 400/500: yorliqlar, menyu, narx izohi, raqamlar, koordinatalar.
  Bosh harflarda ls .06em.

| Token | Qiymat |
|---|---|
| `--fs-mega` | clamp(5.5rem, 24vw, 22rem): hero/footer wordmark |
| `--fs-display` | clamp(3.25rem, 9vw, 9rem): sahifa H1 (qisqa), katta raqamlar |
| `--fs-h1` | clamp(2rem, 3.3vw, 3.25rem): hero H1 (condensed) |
| `--fs-h2` | clamp(2.1rem, 4.6vw, 4.5rem): H2 (condensed 400) |
| `--fs-h3` | 1.25rem: karta sarlavhasi (Archivo 600) |
| `--fs-body` | 1rem |
| `--fs-mono` | .8125rem: mono yorliqlar |
| `--fs-micro` | .6875rem: mono mayda |

Oʻ/Gʻ: U+02BB, tutuq belgisi: U+2019 (build bosqichida avtomatik).

## Bo'shliq va grid
4px asos: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
Varaq: maks. 1440px, chekka `--gutter` = 16px (telefon) / 24px / 32px (≥1200).
Kataklar ichki joyi 16–24px. Bo'lim balandligi: `--section` = clamp(64px, 9vw, 128px).
12 ustunli grid, bo'linishlar assimetrik (5/7, 7/5, 8/4), kataklar 1px `--rule` bilan ajratiladi.

## Shakl
- Barcha burchaklar to'g'ri (radius 0). Yagona istisno: aylana nishon belgilari.
- Tugmalar to'g'ri to'rtburchak, 48px balandlik, matnda mono 500.
- Asosiy tugma: `--accent-deep` fon + `--on-accent` matn + →. Ikkinchisi: ink konturli.
- Soya yo'q. Chuqurlik qatlamlar, ustma-ust qo'yish va parallaks bilan beriladi.

## Rasm qoidalari
- Barcha sahna fotosuratlari **oq-qora** (CSS: `grayscale(1) contrast(1.12)`), ustida donador
  qatlam (`grain.webp`). Sovuq kun yorug'ligi, keng optika, to'q soyalar.
- Mahsulot rasmlari rangli qoladi (xaridor haqiqiy rangni ko'rishi kerak), `--paper-hi`
  ustida `multiply` bilan, shunda oq fon qog'oz rangiga aylanadi.
- Rasm yo'q bo'lsa, kontur xarita, chiziqli ikonka va mono yorliqdan tayyor kompozitsiya
  ko'rsatiladi. Fayl paydo bo'lishi bilan avtomatik almashadi.

## Harakat
Sokin, aniq, qog'oz kabi. Asosiy easing: `expo.out` 1.0s, bloklar `power3.out` 0.8s, 24px.
Faqat `transform`, `opacity`, `clip-path` animatsiya qilinadi: marshrut chiziqlari
`clip-path` bilan chiziladi. Uchta katta lahza:
1. Hero: qog'oz parda (<1.2s). PIKNIC harflari maskadan ko'tariladi, marshrut chiziladi,
   scrollda foto va xarita har xil tezlikda siljiydi.
2. Kategoriyalar: pin qilinadi, fotolar `clip-path` bilan bir-birini yopadi, katta 01/06.
3. Video qatori scroll bilan yon tomonga yuradi.

## Bu dizayn hech qachon qilmaydi
1. Yumaloq burchak, soya, shisha panel yoki gradient ishlatmaydi.
2. To'q sariqni matn foni yoki katta maydon sifatida ishlatmaydi (bitta tugma, chiziqcha,
   marshrut, raqam: shu xolos).
3. Sahna fotosini rangli ko'rsatmaydi va markazga tekislangan "kartochkalar qatori"ni
   bo'limdan bo'limga takrorlamaydi.
