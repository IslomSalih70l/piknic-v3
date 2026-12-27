# Piknic — piknic.uz (v3)

Static site for Piknic, a camping / picnic / winter gear shop in Tashkent. Design follows the
"Cairn Topographic Hiking Maps" reference logic (see `DESIGN.md`).

- `site/` — ready static website (open `site/index.html` or serve the folder)
- `src/*.mjs` + `build.mjs` — page sources; `node build.mjs` regenerates `site/`
- `site/images/` — generated photos (scenes, categories, video posters, product-1)
- `IMAGE_PROMPTS.md` — prompts for missing images (product-2 … product-8)

Local preview: `python3 -m http.server 5179 -d site` → http://localhost:5179
