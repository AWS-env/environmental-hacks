// Generates the pixel-art cloud banks that frame the landing hero.
//
//   node assets-src/clouds/generate-clouds.mjs
//
// Writes public/clouds/<theme>/<name>.svg and src/components/clouds/pieces.generated.ts.
//
// Each cloud is a stack of spheres ("puffs") laid out in a 1730x900 reference
// frame (the screenshot the art was matched to). The frame is cut into cells;
// every cell is shaded like the sphere in front of it, lit from the tree's side,
// then Bayer-dithered into the theme's palette. Cells just outside the puffs
// form a sparse dark halo with the odd gold spark. The grid lines between cells
// come from one mask, so the files hold only horizontal runs of colour.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT_SVG = join(WEB, "public", "clouds");
const OUT_TS = join(WEB, "src", "components", "clouds", "pieces.generated.ts");

const FRAME_W = 1730;
const FRAME_H = 900;
/** Cell pitch in frame units (about one CSS pixel when the hero is 900px tall). */
const CELL = 6;
/** Visible part of each cell; the rest is the grid line. */
const CELL_FILL = 5;
/** Halo margin kept around the puffs on the sides that do not touch the screen edge. */
const MARGIN = 84;

/**
 * One set of SVGs per page theme, from the same geometry.
 * `palette`: shadow → highlight. `lift` raises every shade (light clouds are mostly sunlit).
 * `halo` / `spark`: [colour, opacity] of the dense halo, sparse halo and stray sparks.
 */
const THEMES = {
  // Night: deep shadow → teal → olive → gold → cream.
  dark: {
    palette: ["#0b1a20", "#10252b", "#163234", "#1f3f3c", "#2f5045", "#53614a", "#86794f", "#b9985c", "#dcbf84"],
    lift: 0,
    halo: [["#163234", 0.75], ["#10252b", 0.6]],
    spark: ["#b9985c", 0.85],
  },
  // Day: blue-grey fringe → warm gold → cream.
  light: {
    palette: ["#93aab0", "#adbcb8", "#cbc5a9", "#dccb98", "#e6d095", "#eed8a2", "#f5e3b6", "#faeecd", "#fff8e8"],
    lift: 0.3,
    halo: [["#87a1a9", 0.5], ["#9db4b9", 0.4]],
    spark: ["#e2b04a", 0.9],
  },
};

/**
 * `side`: which screen edge the bank hangs from (light comes from the other side).
 * `open`: frame edges the bank is cut by, besides its own side.
 * `puffs`: [x, y, r] in frame units, back to front.
 */
const PIECES = [
  {
    name: "left-top",
    side: "left",
    open: ["top"],
    brightness: 0.72,
    seed: 11,
    puffs: [
      [30, 10, 95], [140, -20, 70], [180, 55, 50], [95, 110, 72], [20, 175, 70], [150, 150, 46], [70, 250, 52], [140, 228, 36],
    ],
  },
  {
    name: "left-main",
    side: "left",
    open: ["bottom"],
    brightness: 1,
    seed: 23,
    puffs: [
      [-20, 470, 110], [70, 440, 70], [40, 392, 45], [150, 530, 75], [215, 585, 60], [60, 600, 110], [280, 650, 60],
      [180, 680, 90], [345, 725, 55], [410, 765, 48], [300, 800, 85], [470, 820, 45], [525, 880, 40], [90, 810, 100],
      [205, 870, 80], [380, 880, 70], [0, 900, 90],
    ],
  },
  {
    name: "right-top",
    side: "right",
    open: [],
    brightness: 0.95,
    seed: 37,
    puffs: [
      [1750, 290, 110], [1700, 220, 55], [1650, 330, 70], [1710, 400, 90], [1570, 390, 60], [1500, 440, 50],
      [1620, 470, 75], [1445, 480, 38], [1530, 510, 55], [1680, 530, 70],
    ],
  },
  {
    name: "right-bottom",
    side: "right",
    open: ["bottom"],
    brightness: 1,
    seed: 41,
    puffs: [
      [1750, 680, 90], [1680, 660, 50], [1630, 720, 60], [1710, 800, 100], [1530, 780, 55], [1470, 820, 45],
      [1580, 850, 80], [1430, 880, 50], [1660, 920, 90],
    ],
  },
];

/**
 * Light-mode scroll cloud banks that frame the editorial sections below the hero.
 * Each bank is generated with the same Bayer-dithered puff shading and cell grid
 * as the hero clouds so the sky stays visually seamless all the way to the footer.
 *
 * `topPct`: vertical anchor along the light scroll canvas (in % of the scroll container),
 *           ignored when `open` includes `"bottom"` (which pins flush to the bottom edge).
 * `widthVw`: reference width on desktop in viewport-width percentage.
 * `parallax`: subtle scroll speed offset for depth.
 */
const SCROLL_PIECES = [
  {
    name: "scroll-left-1",
    side: "left",
    open: [],
    brightness: 1,
    seed: 53,
    topPct: 0.5,
    widthVw: 30,
    parallax: -0.05,
    puffs: [
      [-15, 210, 105], [85, 175, 76], [175, 225, 68], [260, 275, 58], [340, 320, 48],
      [55, 310, 108], [165, 345, 86], [275, 385, 66], [370, 415, 44], [10, 425, 96],
      [125, 455, 78], [225, 470, 54],
    ],
  },
  {
    name: "scroll-right-1",
    side: "right",
    open: [],
    brightness: 0.98,
    seed: 61,
    topPct: 2,
    widthVw: 31,
    parallax: -0.07,
    puffs: [
      [1745, 200, 112], [1650, 165, 78], [1565, 220, 68], [1480, 270, 54], [1410, 320, 44],
      [1680, 325, 110], [1565, 365, 85], [1455, 405, 64], [1375, 440, 42], [1725, 455, 102],
      [1610, 485, 76], [1500, 515, 54],
    ],
  },
  {
    name: "scroll-left-2",
    side: "left",
    open: [],
    brightness: 0.96,
    seed: 71,
    topPct: 21,
    widthVw: 25,
    parallax: -0.05,
    puffs: [
      [-20, 220, 102], [75, 195, 72], [155, 250, 60], [230, 305, 48],
      [40, 340, 104], [145, 375, 78], [235, 410, 52], [-10, 455, 92], [95, 470, 68],
    ],
  },
  {
    name: "scroll-right-2",
    side: "right",
    open: [],
    brightness: 0.97,
    seed: 83,
    topPct: 24,
    widthVw: 26,
    parallax: -0.06,
    puffs: [
      [1745, 210, 106], [1655, 185, 74], [1575, 240, 62], [1495, 295, 48],
      [1690, 340, 104], [1585, 380, 78], [1485, 415, 56], [1735, 465, 94], [1635, 485, 70],
    ],
  },
  {
    name: "scroll-left-3",
    side: "left",
    open: [],
    brightness: 0.98,
    seed: 97,
    topPct: 45,
    widthVw: 28,
    parallax: -0.05,
    puffs: [
      [-15, 240, 108], [85, 215, 78], [175, 265, 66], [260, 320, 54], [335, 365, 42],
      [55, 365, 108], [165, 405, 82], [265, 445, 62], [350, 470, 44], [5, 485, 96],
      [120, 510, 76], [220, 525, 52],
    ],
  },
  {
    name: "scroll-right-3",
    side: "right",
    open: [],
    brightness: 0.96,
    seed: 109,
    topPct: 42,
    widthVw: 29,
    parallax: -0.07,
    puffs: [
      [1745, 215, 112], [1650, 185, 76], [1565, 245, 68], [1475, 295, 54], [1400, 345, 42],
      [1685, 345, 110], [1575, 390, 86], [1470, 435, 62], [1730, 475, 98],
      [1615, 505, 74], [1515, 525, 52],
    ],
  },
  {
    name: "scroll-left-bottom",
    side: "left",
    open: [],
    brightness: 1,
    seed: 127,
    topPct: 68,
    widthVw: 40,
    parallax: -0.04,
    puffs: [
      [-15, 240, 114], [90, 210, 82], [185, 260, 72], [280, 310, 64], [375, 355, 56],
      [465, 395, 48], [550, 430, 40],
      [60, 355, 112], [185, 390, 92], [305, 420, 78], [420, 445, 62],
      [15, 465, 96], [135, 490, 78], [250, 495, 60], [355, 500, 44],
    ],
  },
  {
    name: "scroll-right-bottom",
    side: "right",
    open: [],
    brightness: 1,
    seed: 139,
    topPct: 66,
    widthVw: 42,
    parallax: -0.05,
    puffs: [
      [1745, 220, 118], [1645, 190, 86], [1550, 245, 76], [1455, 295, 68], [1360, 345, 58],
      [1270, 390, 50], [1180, 430, 42],
      [1675, 350, 114], [1550, 388, 94], [1425, 422, 80], [1305, 450, 64],
      [1715, 465, 98], [1595, 492, 80], [1475, 500, 62], [1365, 505, 46],
    ],
  },
];

// ---------------------------------------------------------------------------

function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y, seed) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth value noise in [0, 1). */
function noise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

const smoothstep = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

// 4x4 ordered-dither thresholds.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const bayer = (i, j) => BAYER[(j & 3) * 4 + (i & 3)];

/** Small puffs along the lit upper arc of each puff, drawn just after it, so the outline billows. */
function withBumps(piece) {
  const rand = mulberry32(piece.seed);
  const towardLight = piece.side === "left" ? 1 : -1;
  const out = [];
  for (const [x, y, r] of piece.puffs) {
    out.push([x, y, r]);
    const count = r > 60 ? 3 : 2;
    for (let k = 0; k < count; k++) {
      // Up is -90°; spread over the top, leaning toward the light.
      const angle = ((-90 + towardLight * 25 + (rand() - 0.5) * 130) * Math.PI) / 180;
      const br = r * (0.34 + rand() * 0.16);
      const dist = r * (0.72 + rand() * 0.12);
      out.push([x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, br]);
    }
  }
  return out;
}

function cropBox(piece, puffs) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y, r] of puffs) {
    minX = Math.min(minX, x - r);
    minY = Math.min(minY, y - r);
    maxX = Math.max(maxX, x + r);
    maxY = Math.max(maxY, y + r);
  }
  const snapDown = (v) => Math.floor(v / CELL) * CELL;
  const snapUp = (v) => Math.ceil(v / CELL) * CELL;
  // Open sides are cut at the frame edge; the bottom runs a little past it so
  // nothing ends in a hard line while the hero scrolls away.
  const x0 = piece.side === "left" ? 0 : snapDown(minX - MARGIN);
  const x1 = piece.side === "right" ? FRAME_W : snapUp(maxX + MARGIN);
  const y0 = piece.open.includes("top") ? 0 : snapDown(minY - MARGIN);
  const y1 = piece.open.includes("bottom") ? snapUp(FRAME_H + 36) : snapUp(maxY + MARGIN);
  return { x0, y0, x1, y1 };
}

function render(piece, theme) {
  const { palette } = theme;
  const puffs = withBumps(piece);
  const box = cropBox(piece, puffs);
  const lx = piece.side === "left" ? 0.55 : -0.55;
  const ll = Math.hypot(lx, 0.8, 0.35);
  const L = [lx / ll, -0.8 / ll, 0.35 / ll];

  // Fades the halo out toward crop edges that sit inside the screen.
  const closedFade = (X, Y) => {
    let f = 1;
    if (piece.side === "left") f *= smoothstep(0, MARGIN * 0.9, box.x1 - X);
    else f *= smoothstep(0, MARGIN * 0.9, X - box.x0);
    if (!piece.open.includes("top")) f *= smoothstep(0, MARGIN * 0.9, Y - box.y0);
    if (!piece.open.includes("bottom")) f *= smoothstep(0, MARGIN * 0.9, box.y1 - Y);
    return f;
  };

  /** Map of "color|opacity" → rows of cell indices. */
  const layers = new Map();
  const put = (key, i, j) => {
    if (!layers.has(key)) layers.set(key, new Map());
    const rows = layers.get(key);
    if (!rows.has(j)) rows.set(j, []);
    rows.get(j).push(i);
  };

  const cols = (box.x1 - box.x0) / CELL;
  const rows = (box.y1 - box.y0) / CELL;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const X = box.x0 + i * CELL + CELL / 2;
      const Y = box.y0 + j * CELL + CELL / 2;
      const gi = (box.x0 / CELL + i) | 0;
      const gj = (box.y0 / CELL + j) | 0;
      // Ragged edges: each puff's radius wobbles by about a cell.
      const wobble = (noise(X / 22, Y / 22, piece.seed) - 0.5) * CELL * 2.2;

      let hit = -1;
      for (let k = puffs.length - 1; k >= 0; k--) {
        const [px, py, pr] = puffs[k];
        if (Math.hypot(X - px, Y - py) < pr + wobble) {
          hit = k;
          break;
        }
      }

      if (hit >= 0) {
        const [px, py, pr] = puffs[hit];
        const nx = (X - px) / pr;
        const ny = (Y - py) / pr;
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const ndl = nx * L[0] + ny * L[1] + nz * L[2];
        const lit = Math.max(0, ndl);

        // Contact shadow where a puff in front of this one starts, so the puffs read apart.
        let occlusion = 1;
        for (let k = hit + 1; k < puffs.length; k++) {
          const [qx, qy, qr] = puffs[k];
          const gap = Math.hypot(X - qx, Y - qy) - qr;
          if (gap < 14) occlusion = Math.min(occlusion, 0.35 + 0.65 * (gap / 14));
        }

        // Darker toward the outer screen edge and the bottom, as in the reference.
        const fromEdge = piece.side === "left" ? X / 480 : (FRAME_W - X) / 480;
        const edgeDim = 0.62 + 0.38 * smoothstep(0, 1, fromEdge);
        const lowDim = 1 - 0.3 * Math.pow(Math.min(1, Math.max(0, Y / FRAME_H)), 2);
        const grain = 0.92 + 0.16 * noise(X / 9, Y / 9, piece.seed + 7);

        const shade = Math.min(1, (0.04 + 1.35 * Math.pow(lit, 1.3)) * occlusion * edgeDim * lowDim * piece.brightness * grain);
        const t = theme.lift + (1 - theme.lift) * shade;
        const scaled = t * (palette.length - 1);
        const base = Math.floor(scaled);
        const level = Math.min(palette.length - 1, base + (scaled - base > bayer(gi, gj) ? 1 : 0));
        put(`${palette[level]}|1`, i, j);
        continue;
      }

      // Halo: distance to the nearest puff surface.
      let dist = Infinity;
      for (const [px, py, pr] of puffs) dist = Math.min(dist, Math.hypot(X - px, Y - py) - pr);
      const fade = closedFade(X, Y);
      const density = (0.5 * Math.exp(-dist / 18) + 0.07 * noise(X / 40, Y / 40, piece.seed + 3)) * fade;
      if (density > bayer(gi, gj) + 0.04) {
        put((density > 0.4 ? theme.halo[0] : theme.halo[1]).join("|"), i, j);
      } else if (hash2(gi, gj, piece.seed + 99) < 0.012 * Math.exp(-dist / 70) * fade) {
        put(theme.spark.join("|"), i, j);
      }
    }
  }

  const w = box.x1 - box.x0;
  const h = box.y1 - box.y0;
  const paths = [];
  // Halo and sparks first, then the cloud from dark to light.
  const order = [...layers.keys()].sort((a, b) => {
    const [ca, oa] = a.split("|");
    const [cb, ob] = b.split("|");
    return Number(oa) - Number(ob) || palette.indexOf(ca) - palette.indexOf(cb);
  });
  for (const key of order) {
    const [color, opacity] = key.split("|");
    let d = "";
    for (const [j, cells] of [...layers.get(key).entries()].sort((a, b) => a[0] - b[0])) {
      cells.sort((a, b) => a - b);
      for (let s = 0; s < cells.length; ) {
        let e = s;
        while (e + 1 < cells.length && cells[e + 1] === cells[e] + 1) e++;
        d += `M${cells[s] * CELL} ${j * CELL}h${(e - s + 1) * CELL}v${CELL}h-${(e - s + 1) * CELL}z`;
        s = e + 1;
      }
    }
    paths.push(`<path fill="${color}"${opacity === "1" ? "" : ` fill-opacity="${opacity}"`} d="${d}"/>`);
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<defs><pattern id="g" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse">` +
    `<rect width="${CELL}" height="${CELL}" fill="#2a2a2a"/><rect width="${CELL_FILL}" height="${CELL_FILL}" fill="#fff"/></pattern>` +
    `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="url(#g)"/></mask></defs>` +
    `<g mask="url(#m)">${paths.join("")}</g></svg>\n`;

  return { svg, box };
}

mkdirSync(dirname(OUT_TS), { recursive: true });
for (const name of Object.keys(THEMES)) mkdirSync(join(OUT_SVG, name), { recursive: true });

const entries = [];
for (const piece of PIECES) {
  let box;
  for (const [name, theme] of Object.entries(THEMES)) {
    const out = render(piece, theme);
    box = out.box;
    writeFileSync(join(OUT_SVG, name, `${piece.name}.svg`), out.svg);
    console.log(`${name}/${piece.name}.svg  ${box.x1 - box.x0}x${box.y1 - box.y0}  ${(out.svg.length / 1024).toFixed(1)} KB`);
  }
  entries.push({
    name: piece.name,
    side: piece.side,
    // Vertical placement as % of the hero height; bottom-cut banks hang from the bottom.
    anchor: piece.open.includes("bottom") ? "bottom" : "top",
    offset: +(((piece.open.includes("bottom") ? FRAME_H - box.y1 : box.y0) / FRAME_H) * 100).toFixed(3),
    height: +(((box.y1 - box.y0) / FRAME_H) * 100).toFixed(3),
    width: box.x1 - box.x0,
    pixelHeight: box.y1 - box.y0,
  });
}

const scrollEntries = [];
for (const piece of SCROLL_PIECES) {
  let box;
  for (const [name, theme] of Object.entries(THEMES)) {
    const out = render(piece, theme);
    box = out.box;
    writeFileSync(join(OUT_SVG, name, `${piece.name}.svg`), out.svg);
    console.log(`${name}/${piece.name}.svg  ${box.x1 - box.x0}x${box.y1 - box.y0}  ${(out.svg.length / 1024).toFixed(1)} KB`);
  }
  scrollEntries.push({
    name: piece.name,
    side: piece.side,
    anchor: piece.open.includes("bottom") ? "bottom" : "top",
    topPct: piece.topPct,
    widthVw: piece.widthVw,
    parallax: piece.parallax,
    width: box.x1 - box.x0,
    pixelHeight: box.y1 - box.y0,
  });
}

writeFileSync(
  OUT_TS,
  `// Generated by assets-src/clouds/generate-clouds.mjs. Do not edit by hand.\n\n` +
    `export interface CloudPiece {\n  name: string;\n  side: "left" | "right";\n  anchor: "top" | "bottom";\n` +
    `  /** Distance from the anchor edge, in % of the hero height. */\n  offset: number;\n` +
    `  /** Height in % of the hero height. */\n  height: number;\n  width: number;\n  pixelHeight: number;\n}\n\n` +
    `export interface ScrollCloudPiece {\n  name: string;\n  side: "left" | "right";\n  anchor: "top" | "bottom";\n` +
    `  /** Vertical anchor along the light-mode scroll canvas (% of container height). */\n  topPct: number;\n` +
    `  /** Reference width on desktop in viewport-width percentage. */\n  widthVw: number;\n` +
    `  /** Subtle vertical scroll parallax factor. */\n  parallax: number;\n` +
    `  width: number;\n  pixelHeight: number;\n}\n\n` +
    `export const CLOUD_PIECES: CloudPiece[] = ${JSON.stringify(entries, null, 2)};\n\n` +
    `export const SCROLL_CLOUD_PIECES: ScrollCloudPiece[] = ${JSON.stringify(scrollEntries, null, 2)};\n`,
);
