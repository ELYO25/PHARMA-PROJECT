import fs from "fs";
import path from "path";
import zlib from "zlib";

// Simple PNG generator in pure Node.js without any external C++ dependencies
function createPng(width, height, drawPixel) {
  // RGBA buffer: each scanline has 1 filter byte (0) + width * 4 bytes
  const scanlineLength = 1 + width * 4;
  const rawBuffer = Buffer.alloc(scanlineLength * height);

  for (let y = 0; y < height; y++) {
    const rowStart = y * scanlineLength;
    rawBuffer[rowStart] = 0; // Filter type: None

    for (let x = 0; x < width; x++) {
      const pixelOffset = rowStart + 1 + x * 4;
      const [r, g, b, a] = drawPixel(x, y, width, height);
      rawBuffer[pixelOffset] = r;
      rawBuffer[pixelOffset + 1] = g;
      rawBuffer[pixelOffset + 2] = b;
      rawBuffer[pixelOffset + 3] = a;
    }
  }

  const deflated = zlib.deflateSync(rawBuffer);

  // PNG Header
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  // IHDR Chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // Bit depth: 8
  ihdrData[9] = 6; // Color type: RGBA
  ihdrData[10] = 0; // Compression
  ihdrData[11] = 0; // Filter
  ihdrData[12] = 0; // Interlace
  const ihdrChunk = createChunk("IHDR", ihdrData);

  // IDAT Chunk
  const idatChunk = createChunk("IDAT", deflated);

  // IEND Chunk
  const iendChunk = createChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const len = data.length;
  const buffer = Buffer.alloc(8 + len + 4);
  buffer.writeUInt32BE(len, 0);
  buffer.write(type, 4, 4, "ascii");
  data.copy(buffer, 8);
  const crc = crc32(Buffer.concat([Buffer.from(type, "ascii"), data]));
  buffer.writeUInt32BE(crc, 8 + len);
  return buffer;
}

// CRC32 implementation
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// Pixel drawer: Medical pill + teal background with smooth anti-aliased geometry
function drawIconPixel(x, y, w, h, isMaskable = false) {
  const nx = (x / w) * 2 - 1; // -1 to 1
  const ny = (y / h) * 2 - 1; // -1 to 1

  // Outer Squircle / Rounded rectangle check
  const cornerRadius = isMaskable ? 0.0 : 0.44;
  const absX = Math.abs(nx);
  const absY = Math.abs(ny);
  
  if (!isMaskable) {
    if (absX > 1 - cornerRadius && absY > 1 - cornerRadius) {
      const dx = absX - (1 - cornerRadius);
      const dy = absY - (1 - cornerRadius);
      if (dx * dx + dy * dy > cornerRadius * cornerRadius) {
        return [0, 0, 0, 0]; // Transparent outside corner
      }
    }
  }

  // Teal gradient background: from #0d9488 to #047857
  const t = (nx + ny + 2) / 4;
  let bgR = Math.round(13 * (1 - t) + 4 * t);
  let bgG = Math.round(148 * (1 - t) + 120 * t);
  let bgB = Math.round(136 * (1 - t) + 87 * t);

  // Scaled coordinates for the pill icon in center
  const scale = isMaskable ? 0.58 : 0.72;
  const px = nx / scale;
  const py = ny / scale;

  // Rotate coordinates by 45 degrees
  const angle = -Math.PI / 4;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const rx = px * cos - py * sin;
  const ry = px * sin + py * cos;

  // Pill dimensions: width 0.7, height 0.35, round ends
  const pillW = 0.65;
  const pillH = 0.30;
  const capRadius = pillH / 2;

  // Check if inside pill
  const pillDx = Math.abs(rx) - (pillW / 2 - capRadius);
  const inPillX = pillDx <= 0 || (pillDx * pillDx + ry * ry <= capRadius * capRadius);

  if (Math.abs(ry) <= capRadius && inPillX) {
    // Left half (rx < 0): White with teal medical cross
    if (rx < -0.01) {
      // Check cross symbol
      const crossCenterX = -(pillW / 4);
      const crossArmW = 0.045;
      const crossArmL = 0.11;
      const inCrossH = Math.abs(rx - crossCenterX) <= crossArmL && Math.abs(ry) <= crossArmW;
      const inCrossV = Math.abs(rx - crossCenterX) <= crossArmW && Math.abs(ry) <= crossArmL;

      if (inCrossH || inCrossV) {
        return [13, 148, 136, 255]; // Teal cross
      }
      return [255, 255, 255, 255]; // White left half
    }
    // Right half (rx > 0): Emerald green with shine dot
    if (rx > 0.01) {
      const shineDx = rx - (pillW / 4);
      const shineDy = ry - 0.04;
      if (shineDx * shineDx + shineDy * shineDy <= 0.04 * 0.04) {
        return [255, 255, 255, 230]; // Shine reflection
      }
      return [52, 211, 153, 255]; // Emerald right half
    }
    // Seam line
    return [15, 118, 110, 255];
  }

  return [bgR, bgG, bgB, 255];
}

const publicDir = path.resolve("public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

console.log("Generating PWA PNG icons...");

// 1. Apple Touch Icon (180x180)
const appleIcon = createPng(180, 180, (x, y, w, h) => drawIconPixel(x, y, w, h, false));
fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), appleIcon);
console.log("Created public/apple-touch-icon.png (180x180)");

// 2. PWA 192x192
const pwa192 = createPng(192, 192, (x, y, w, h) => drawIconPixel(x, y, w, h, false));
fs.writeFileSync(path.join(publicDir, "pwa-192x192.png"), pwa192);
console.log("Created public/pwa-192x192.png (192x192)");

// 3. PWA 512x512
const pwa512 = createPng(512, 512, (x, y, w, h) => drawIconPixel(x, y, w, h, false));
fs.writeFileSync(path.join(publicDir, "pwa-512x512.png"), pwa512);
console.log("Created public/pwa-512x512.png (512x512)");

// 4. PWA Maskable 512x512 (Safe-zone padded)
const pwaMaskable = createPng(512, 512, (x, y, w, h) => drawIconPixel(x, y, w, h, true));
fs.writeFileSync(path.join(publicDir, "pwa-maskable-512x512.png"), pwaMaskable);
console.log("Created public/pwa-maskable-512x512.png (512x512 maskable)");

// 5. Favicon copy
fs.writeFileSync(path.join(publicDir, "favicon.ico"), pwa192);
console.log("Created public/favicon.ico");
