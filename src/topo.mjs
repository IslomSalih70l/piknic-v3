// Build-time topographic contour map (2D SVG, generated once, deterministic).
// Marching squares over a seeded height field; segments are joined into polylines.

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export function topoSVG({ W = 960, H = 640, cell = 6, seed = 11, levels = 46, stroke = "#1F1E1C" } = {}) {
  const r = rng(seed);
  const peaks = Array.from({ length: 9 }, () => ({ x: r() * W, y: r() * H, h: 0.5 + r(), s: 90 + r() * 170 }));
  peaks.push({ x: W * 0.62, y: H * 0.42, h: 1.9, s: 150 });  // main summit
  peaks.push({ x: W * 0.22, y: H * 0.7, h: 1.1, s: 120 });
  // smooth value noise for organic wobble
  const NG = 22, grid = Array.from({ length: (NG + 1) * (NG + 1) }, () => r());
  const noise = (x, y) => {
    const gx = (x / W) * NG, gy = (y / H) * NG, x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = gx - x0, fy = gy - y0, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const g = (i, j) => grid[Math.min(NG, j) * (NG + 1) + Math.min(NG, i)];
    return (g(x0, y0) * (1 - sx) + g(x0 + 1, y0) * sx) * (1 - sy) + (g(x0, y0 + 1) * (1 - sx) + g(x0 + 1, y0 + 1) * sx) * sy;
  };
  const height = (x, y) => {
    let h = 0;
    for (const p of peaks) h += p.h * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / (2 * p.s * p.s));
    // ridge running diagonally, like a Tian Shan spur
    const d = Math.abs((y - H * 0.95) + (x - 0) * 0.55) / Math.hypot(1, 0.55);
    h += 0.8 * Math.exp(-(d * d) / (2 * 70 * 70));
    return h + noise(x, y) * 0.55;
  };
  const nx = Math.ceil(W / cell) + 1, ny = Math.ceil(H / cell) + 1, F = new Float64Array(nx * ny);
  let min = Infinity, max = -Infinity;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = height(i * cell, j * cell); F[j * nx + i] = v; if (v < min) min = v; if (v > max) max = v; }

  const paths = { thin: [], index: [] };
  for (let L = 1; L < levels; L++) {
    const t = min + ((max - min) * L) / levels, segs = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = F[j * nx + i], b = F[j * nx + i + 1], c = F[(j + 1) * nx + i + 1], d = F[(j + 1) * nx + i];
      const idx = (a > t) * 8 + (b > t) * 4 + (c > t) * 2 + (d > t);
      if (idx === 0 || idx === 15) continue;
      const x = i * cell, y = j * cell, lerp = (p, q) => (t - p) / (q - p);
      const T = [x + cell * lerp(a, b), y], R = [x + cell, y + cell * lerp(b, c)], B = [x + cell * lerp(d, c), y + cell], Lf = [x, y + cell * lerp(a, d)];
      const table = { 1: [[Lf, B]], 2: [[B, R]], 3: [[Lf, R]], 4: [[T, R]], 5: [[Lf, T], [B, R]], 6: [[T, B]], 7: [[Lf, T]], 8: [[Lf, T]], 9: [[T, B]], 10: [[T, R], [Lf, B]], 11: [[T, R]], 12: [[Lf, R]], 13: [[B, R]], 14: [[Lf, B]] };
      for (const s of table[idx]) segs.push(s);
    }
    // join segments into polylines
    const key = (p) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`, ends = new Map(), used = new Uint8Array(segs.length);
    segs.forEach((s, k) => { for (const p of s) { const kk = key(p); (ends.get(kk) || ends.set(kk, []).get(kk)).push(k); } });
    for (let k = 0; k < segs.length; k++) {
      if (used[k]) continue; used[k] = 1;
      const line = [segs[k][0], segs[k][1]];
      for (const dir of [1, 0]) {
        for (;;) {
          const tip = dir ? line[line.length - 1] : line[0], cand = (ends.get(key(tip)) || []).find((n) => !used[n]);
          if (cand === undefined) break; used[cand] = 1;
          const s = segs[cand], nxt = key(s[0]) === key(tip) ? s[1] : s[0];
          dir ? line.push(nxt) : line.unshift(nxt);
        }
      }
      if (line.length < 9) continue;
      // light simplification: drop every other point on long lines
      const pts = line.filter((_, n) => n === 0 || n === line.length - 1 || n % 2 === 0);
      const d = "M" + pts.map((p) => `${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join("L");
      (L % 5 === 0 ? paths.index : paths.thin).push(d);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="${stroke}" stroke-linejoin="round" stroke-linecap="round"><path stroke-opacity=".42" stroke-width=".7" d="${paths.thin.join("")}"/><path stroke-opacity=".62" stroke-width="1.2" d="${paths.index.join("")}"/></g></svg>`;
}
