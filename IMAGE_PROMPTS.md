> **v3 (Cairn namunasi):** saytda sahna fotolari CSS bilan oq-qora qilib ko'rsatiladi, shuning uchun rangli yoki oq-qora generatsiya ikkalasi ham mos keladi. Mahsulot rasmlari (product-*) rangli qoladi.

# Rasmlar uchun promptlar (Gemini / Nano Banana)

Rasmlarni gemini.google.com (yoki aistudio.google.com) da yarating, **WebP** formatga o'tkazing va
`site/images/` papkasiga aynan shu nom bilan qo'ying. Sayt faylni avtomatik ko'radi — kodni
o'zgartirish shart emas. (JPG bo'lsa: `cwebp -q 82 rasm.jpg -o site/images/hero-wide.webp`.)

API kalit bilan avtomatik yaratish: aistudio.google.com da kalit oling, uni terminalda
`export GEMINI_API_KEY=...` qilib saqlang (chatga yoki fayllarga yozmang), so'ng:
`cd ~/Projects/piknic && npm i @google/genai sharp && node scripts/generate-images.mjs`.
Skript mavjud fayllarni o'tkazib yuboradi.

**Har bir sahna promptining oxiriga qo'shiladi (umumiy ko'rinish):**

> Editorial outdoor photograph, natural light, real textures, black-and-white documentary look: cool clear daylight, deep blacks, bright overcast skies, high contrast, 28–35mm wide lens, visible fine film grain, Tian Shan mountain landscape of Uzbekistan. Not a 3D render, not an illustration. No text, no logos, no watermark.

Mahsulot rasmlari (product-*) uchun umumiy qo'shimcha o'rniga:

> Studio product photograph, alone on a plain #F6F4EE warm sand background, three-quarter view, soft natural shadow, no brand marks, no text, no logos, no watermark. Not a 3D render.

| Fayl | Nisbat | O'lcham | Prompt |
|---|---|---|---|
| `hero-wide.webp` | 21:9 | 2K | Blue hour in the mountains. A single dome tent glowing warm from inside, placed right of center on a grassy alpine ridge, a small campfire beside it, first stars in a deep blue sky. The left 50% of the frame is a dark, calm, empty mountain slope — clean negative space for text. No people. |
| `hero-mobile.webp` | 9:16 | 2K | The same scene as the reference image (attach hero-wide): blue hour, glowing tent and small campfire in the lower half of the frame, a calm deep-blue sky with first stars filling the upper half. No people. |
| `cat-tents.webp` | 4:5 | 1K | A tent on a grassy mountain ridge at sunrise, door open toward the view of layered ridges, dew on the grass. |
| `cat-heating.webp` | 4:5 | 1K | Close shot of a portable camping gas stove with a dented kettle, steam rising, frosty cold morning, hands not visible. |
| `cat-power.webp` | 4:5 | 1K | A portable power station and a camping lantern lighting a wooden camp table at night, warm pool of light, dark mountains behind. |
| `cat-furniture.webp` | 4:5 | 1K | Two folding camping chairs and a low camping table beside a calm mountain lake, late afternoon. |
| `cat-kitchen.webp` | 4:5 | 1K | Overhead view: a steel thermos, enamel mugs and a cool box on a wooden board on the grass. |
| `cat-winter.webp` | 4:5 | 1K | A snowboard standing upright in fresh snow, ski goggles hanging on it, low winter sun, mountain slope. |
| `about-1.webp` | 4:5 | 1K | Camping gear laid out neatly in order on canvas (knolling): tent bag, stove, lantern, thermos, rope, mugs. No people. |
| `about-2.webp` | 1:1 | 1K | Close-up of hands tightening a tent guy rope on a peg in grass. No faces. |
| `video-1.webp` | 9:16 | 1K | Inside a winter tent with a compact diesel heater glowing, frost on the tent fabric outside, cosy warm light. No people. |
| `video-2.webp` | 9:16 | 1K | A large portable power station on a camp table powering a kettle and lights at dusk. No people. |
| `video-3.webp` | 9:16 | 1K | A powerful portable gas stove with a strong blue flame, close, cold evening. No people. |
| `video-4.webp` | 9:16 | 1K | A large inflatable air tent being inflated on a meadow, beams half-filled, mountains behind. No people. |
| `video-5.webp` | 9:16 | 1K | Snowboard, goggles, balaclava and gloves laid out on fresh snow, low sun. No people. |
| `morning.webp` | 21:9 | 2K | The same location as the reference image (attach hero-wide) at sunrise: tent door open, campfire out with a thin trail of smoke, thin mist in the valley, warm first light. No people. |
| `product-1.webp` | 1:1 | 1K | Large inflatable air tent for 3–4 people, 600D fabric, dark green. |
| `product-2.webp` | 1:1 | 1K | Compact dome travel tent for 2–3 people, olive green. |
| `product-3.webp` | 1:1 | 1K | Inflatable camping mattress with a small built-in pump, dark green. |
| `product-4.webp` | 1:1 | 1K | Portable tourist gas stove with a carry case. |
| `product-5.webp` | 1:1 | 1K | Portable 30-litre car fridge / cooler box, grey and black (no brand marks). |
| `product-6.webp` | 1:1 | 1K | Hard-shell cool box (thermobox) with handles. |
| `product-7.webp` | 1:1 | 1K | Rechargeable camping lantern, warm light on. |
| `product-8.webp` | 1:1 | 1K | Snowboard goggles with a mirrored orange lens. |

**Muhim:** `product-*`, `about-*`, `video-*` — vaqtinchalik. Ishga tushirishdan oldin haqiqiy
mahsulot va do'kon suratlariga almashtiring: xaridor real tovarni ko'rishi kerak.
Yaratilgan odamlarni jamoa, do'kon yoki xaridor sifatida ko'rsatmang.

Har bir rasmni tekshiring: buzilgan buyumlar, soxta yozuvlar, to'plamga mos kelmaslik. Hero'da
sarlavha haqiqiy rasm ustida o'qilishini sinab ko'ring (chap tomon qorong'i bo'lishi kerak).
