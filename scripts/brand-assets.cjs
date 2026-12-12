/**
 * Génère les images de la marque ASH à partir de la géométrie du logo, sans dépendance.
 * Usage : node scripts/brand-assets.cjs
 *
 * Le logo (grille 512) : deux carrés arrondis imbriqués, [205,405]×[105,305] et [105,305]×[205,405],
 * rayons 50, deux congés concaves de rayon 50 aux jonctions, et un disque de rayon 50 au centre.
 * La même géométrie est utilisée en SVG dans src/components/brand/Logo.tsx.
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PAPER = [0xe6, 0xe2, 0xd8];
const INK = [0x0b, 0x0a, 0x07];

function inRoundRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + r), x1 - r);
  const cy = Math.min(Math.max(y, y0 + r), y1 - r);
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

/** Vrai si le point (grille 512, logo centré sur 255) est dans la marque encre. */
function inMark(x, y) {
  if ((x - 255) ** 2 + (y - 255) ** 2 < 50 * 50) return false;
  if (inRoundRect(x, y, 205, 105, 405, 305, 50)) return true;
  if (inRoundRect(x, y, 105, 205, 305, 405, 50)) return true;
  if (x >= 155 && x <= 205 && y >= 155 && y <= 205 && (x - 155) ** 2 + (y - 155) ** 2 >= 2500) return true;
  if (x >= 305 && x <= 355 && y >= 305 && y <= 355 && (x - 355) ** 2 + (y - 355) ** 2 >= 2500) return true;
  return false;
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}
function png(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/**
 * @param size taille de l'image
 * @param markScale part de l'image occupée par la marque (300/512 sur l'icône d'origine)
 * @param background couleur du fond, ou null pour un fond transparent
 * @param ink couleur de la marque
 */
function render(size, markScale, background, ink) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = (300 / markScale) / size; // unités de grille par pixel
  const offset = 255 - (size / 2) * scale;
  const SS = 4; // suréchantillonnage 4×4 pour des bords lisses
  for (let py = 0; py < size; py += 1) {
    for (let px = 0; px < size; px += 1) {
      let hits = 0;
      for (let sy = 0; sy < SS; sy += 1) {
        for (let sx = 0; sx < SS; sx += 1) {
          const gx = offset + (px + (sx + 0.5) / SS) * scale;
          const gy = offset + (py + (sy + 0.5) / SS) * scale;
          if (inMark(gx, gy)) hits += 1;
        }
      }
      const a = hits / (SS * SS);
      const i = (py * size + px) * 4;
      if (background) {
        for (let k = 0; k < 3; k += 1) rgba[i + k] = Math.round(background[k] * (1 - a) + ink[k] * a);
        rgba[i + 3] = 255;
      } else {
        for (let k = 0; k < 3; k += 1) rgba[i + k] = ink[k];
        rgba[i + 3] = Math.round(a * 255);
      }
    }
  }
  return png(size, size, rgba);
}

const out = path.join(__dirname, '..', 'assets', 'brand');
fs.mkdirSync(out, { recursive: true });
const files = {
  // Icône iOS / générale : fond papier plein, le système arrondit les coins.
  'icon.png': render(1024, 300 / 512, PAPER, INK),
  // Android adaptatif : la marque reste dans la zone sûre (66 % centraux).
  'adaptive-foreground.png': render(1024, 0.42, null, INK),
  // Android 13+ icône monochrome thématique.
  'adaptive-monochrome.png': render(1024, 0.42, null, [255, 255, 255]),
  // Écran natif de démarrage : la marque seule, sur la couleur de fond choisie dans app.json.
  'splash-ink.png': render(512, 0.8, null, INK),
  'splash-paper.png': render(512, 0.8, null, PAPER),
  'play-store.png': render(512, 300 / 512, PAPER, INK),
};
for (const [name, data] of Object.entries(files)) {
  fs.writeFileSync(path.join(out, name), data);
  console.log(`${name} ${(data.length / 1024).toFixed(1)} Ko`);
}
