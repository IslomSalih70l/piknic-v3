// Generates site images once, at build time. The website never calls Gemini.
// Usage:  export GEMINI_API_KEY=...   (never commit it)
//         npm i @google/genai sharp && node scripts/generate-images.mjs
// If the call is rejected, check the model name at ai.google.dev/gemini-api/docs/nanobanana
import { GoogleGenAI } from "@google/genai";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY topilmadi. aistudio.google.com da kalit yarating va muhit o'zgaruvchisi sifatida saqlang.");
  process.exit(1);
}
const OUT = path.resolve("site/images");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const LOOK = "Editorial outdoor photograph, 35mm lens, natural light, muted forest greens and warm sand tones with a single warm light source, subtle film grain, real textures, Tian Shan mountain landscape of Uzbekistan. Not a 3D render, not an illustration. No text, no logos, no watermark.";
const PRODUCT = "Studio product photograph, alone on a plain #F6F4EE warm sand background, three-quarter view, soft natural shadow, no brand marks, no text, no logos, no watermark. Not a 3D render.";

const S = (name, ratio, prompt, extra = {}) => ({ name, ratio, prompt: `${prompt} ${LOOK}`, ...extra });
const P = (name, prompt) => ({ name, ratio: "1:1", prompt: `${prompt} ${PRODUCT}` });

const LIST = [
  S("hero-wide", "21:9", "Blue hour in the mountains. A single dome tent glowing warm from inside, right of center on a grassy alpine ridge, a small campfire beside it, first stars in a deep blue sky. The left 50% of the frame is a dark, calm, empty mountain slope, clean negative space for text. No people.", { size: "2K" }),
  S("hero-mobile", "9:16", "The same scene as the reference image: blue hour, glowing tent and small campfire in the lower half, calm deep-blue sky with first stars above. No people.", { size: "2K", ref: "hero-wide" }),
  S("cat-tents", "4:5", "A tent on a grassy mountain ridge at sunrise, door open toward the view of layered ridges."),
  S("cat-heating", "4:5", "Close shot of a portable camping gas stove with a kettle, steam rising, frosty cold morning."),
  S("cat-power", "4:5", "A portable power station and a camping lantern lighting a wooden camp table at night."),
  S("cat-furniture", "4:5", "Two folding camping chairs and a low camping table beside a calm mountain lake."),
  S("cat-kitchen", "4:5", "Overhead view: a steel thermos, enamel mugs and a cool box on a wooden board."),
  S("cat-winter", "4:5", "A snowboard standing in fresh snow, ski goggles hanging on it, low winter sun."),
  S("about-1", "4:5", "Camping gear laid out neatly in order on canvas, knolling. No people."),
  S("about-2", "1:1", "Close-up of hands tightening a tent guy rope on a peg in grass. No faces."),
  S("video-1", "9:16", "Inside a winter tent with a compact heater glowing, frost outside, cosy warm light. No people."),
  S("video-2", "9:16", "A large portable power station on a camp table powering a kettle and lights at dusk. No people."),
  S("video-3", "9:16", "A powerful portable gas stove with a strong blue flame, close, cold evening. No people."),
  S("video-4", "9:16", "A large inflatable air tent being inflated on a meadow, mountains behind. No people."),
  S("video-5", "9:16", "Snowboard, goggles, balaclava and gloves laid out on fresh snow, low sun. No people."),
  S("morning", "21:9", "The same location as the reference image at sunrise: tent door open, campfire out with a thin trail of smoke, thin mist in the valley. No people.", { size: "2K", ref: "hero-wide" }),
  P("product-1", "Large inflatable air tent for 3-4 people, 600D fabric, dark green."),
  P("product-2", "Compact dome travel tent for 2-3 people, olive green."),
  P("product-3", "Inflatable camping mattress with a small built-in pump, dark green."),
  P("product-4", "Portable tourist gas stove with a carry case."),
  P("product-5", "Portable 30-litre car fridge, grey and black."),
  P("product-6", "Hard-shell cool box with handles."),
  P("product-7", "Rechargeable camping lantern, warm light on."),
  P("product-8", "Snowboard goggles with a mirrored orange lens."),
];

export async function makeImage({ name, prompt, ratio, size = "1K", ref }) {
  const input = [{ type: "text", text: prompt }];
  if (ref) input.push({ type: "image", mime_type: "image/webp",
                        data: (await fs.readFile(path.join(OUT, `${ref}.webp`))).toString("base64") });
  const res = await ai.interactions.create({
    model: "gemini-nano-banana-2.1",
    input,
    response_format: { type: "image", mime_type: "image/jpeg", aspect_ratio: ratio, image_size: size }
  });
  if (!res.output_image?.data) throw new Error(`No image returned: ${name}`);
  await fs.mkdir(OUT, { recursive: true });
  await sharp(Buffer.from(res.output_image.data, "base64")).webp({ quality: 82 }).toFile(path.join(OUT, `${name}.webp`));
}

for (const item of LIST) {
  const file = path.join(OUT, `${item.name}.webp`);
  try { await fs.access(file); console.log("bor:", item.name); continue; } catch {}
  for (let attempt = 1; attempt <= 3; attempt++) {
    try { await makeImage(item); console.log("tayyor:", item.name); break; }
    catch (e) { console.warn(`xato (${attempt}/3) ${item.name}:`, e.message); if (attempt === 3) console.warn("o'tkazildi:", item.name); }
  }
}
console.log("Har bir rasmni ko'zdan kechiring: buzilgan buyum, soxta yozuv, to'plamga mos kelmaslik.");
