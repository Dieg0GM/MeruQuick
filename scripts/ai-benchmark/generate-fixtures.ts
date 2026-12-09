/**
 * Generates 8 small JPEG fixtures used by the AI benchmark.
 *
 * The fixtures are intentionally synthetic (solid colors
 * with a product-like label) so the benchmark is fully
 * reproducible and does not require uploading real product
 * photos. The benchmark only measures latency, token counts
 * and cost; the content of the model's response is not
 * evaluated.
 *
 * Output: scripts/ai-benchmark/fixtures/images/product-1.jpg
 *         ... product-8.jpg
 *
 * Each image is 640×640 WebP-encoded to mimic the client's
 * post-compression payload (D-031, IMAGE_TARGET_WIDTH=1600
 * by default, but smaller for the benchmark to keep bytes
 * low). The actual format used by the providers is WebP for
 * Gemini/OpenRouter when the image is `image/webp`; OpenRouter
 * also accepts JPEG.
 */

import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const FIXTURE_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "fixtures",
  "images",
);

interface ProductSpec {
  category: string;
  name: string;
  brand: string;
  bg: { r: number; g: number; b: number };
  accent: { r: number; g: number; b: number };
  shape: "box" | "circle" | "book" | "shoe" | "phone" | "figure";
}

const CATALOG: ProductSpec[] = [
  // Electronics
  {
    category: "electronics",
    name: "Wireless headphones",
    brand: "Sony",
    bg: { r: 240, g: 240, b: 245 },
    accent: { r: 30, g: 30, b: 35 },
    shape: "box",
  },
  {
    category: "electronics",
    name: "Mirrorless camera",
    brand: "Canon",
    bg: { r: 25, g: 25, b: 30 },
    accent: { r: 220, g: 60, b: 60 },
    shape: "box",
  },
  {
    category: "electronics",
    name: "Smartphone",
    brand: "Apple",
    bg: { r: 30, g: 30, b: 40 },
    accent: { r: 180, g: 180, b: 200 },
    shape: "phone",
  },
  // Clothing
  {
    category: "clothing",
    name: "Cotton t-shirt",
    brand: "Uniqlo",
    bg: { r: 250, g: 245, b: 240 },
    accent: { r: 90, g: 130, b: 200 },
    shape: "box",
  },
  {
    category: "clothing",
    name: "Wool sweater",
    brand: "Muji",
    bg: { r: 230, g: 215, b: 195 },
    accent: { r: 100, g: 60, b: 40 },
    shape: "box",
  },
  {
    category: "clothing",
    name: "Sneakers",
    brand: "Nike",
    bg: { r: 220, g: 220, b: 230 },
    accent: { r: 240, g: 80, b: 60 },
    shape: "shoe",
  },
  // Toys
  {
    category: "toys",
    name: "Plush bear",
    brand: "Build-A-Bear",
    bg: { r: 255, g: 230, b: 210 },
    accent: { r: 200, g: 100, b: 80 },
    shape: "figure",
  },
  {
    category: "toys",
    name: "LEGO set",
    brand: "LEGO",
    bg: { r: 250, g: 220, b: 50 },
    accent: { r: 220, g: 30, b: 30 },
    shape: "box",
  },
  {
    category: "toys",
    name: "Action figure",
    brand: "Bandai",
    bg: { r: 200, g: 220, b: 240 },
    accent: { r: 80, g: 80, b: 80 },
    shape: "figure",
  },
  // Books
  {
    category: "books",
    name: "Novel",
    brand: "Penguin",
    bg: { r: 60, g: 90, b: 140 },
    accent: { r: 240, g: 220, b: 180 },
    shape: "book",
  },
  {
    category: "books",
    name: "Manga volume",
    brand: "Shueisha",
    bg: { r: 240, g: 240, b: 240 },
    accent: { r: 30, g: 30, b: 30 },
    shape: "book",
  },
  {
    category: "books",
    name: "Cookbook",
    brand: "Taschen",
    bg: { r: 220, g: 200, b: 170 },
    accent: { r: 140, g: 80, b: 50 },
    shape: "book",
  },
  // Accessories
  {
    category: "accessories",
    name: "Wristwatch",
    brand: "Casio",
    bg: { r: 30, g: 30, b: 40 },
    accent: { r: 200, g: 200, b: 220 },
    shape: "circle",
  },
  {
    category: "accessories",
    name: "Sunglasses",
    brand: "Ray-Ban",
    bg: { r: 50, g: 50, b: 60 },
    accent: { r: 200, g: 150, b: 100 },
    shape: "box",
  },
  {
    category: "accessories",
    name: "Leather bag",
    brand: "Coach",
    bg: { r: 180, g: 130, b: 90 },
    accent: { r: 90, g: 60, b: 40 },
    shape: "box",
  },
];

function shapeSvg(spec: ProductSpec, idx: number): string {
  const center = 320;
  const w = 360;
  const h = 360;
  const x = center - w / 2;
  const y = center - h / 2;
  const bg = `rgb(${spec.bg.r},${spec.bg.g},${spec.bg.b})`;
  const ac = `rgb(${spec.accent.r},${spec.accent.g},${spec.accent.b})`;
  let shape = "";
  switch (spec.shape) {
    case "circle":
      shape = `<circle cx="${center}" cy="${center}" r="170" fill="${ac}"/>`;
      break;
    case "phone":
      shape = `<rect x="${x + 30}" y="${y}" width="${w - 60}" height="${h}" rx="24" fill="${ac}"/>`;
      break;
    case "book":
      shape = `<rect x="${x + 20}" y="${y + 20}" width="${w - 40}" height="${h - 40}" fill="${ac}"/>
               <rect x="${x + 20}" y="${y + 20}" width="8" height="${h - 40}" fill="rgba(0,0,0,0.3)"/>`;
      break;
    case "shoe":
      shape = `<path d="M${x},${center + 60} Q${x},${center - 40} ${x + 100},${center - 60} L${x + w - 40},${center - 40} L${x + w},${center} L${x + w},${center + 80} Z" fill="${ac}"/>`;
      break;
    case "figure":
      shape = `<circle cx="${center}" cy="${center - 90}" r="60" fill="${ac}"/>
               <rect x="${center - 60}" y="${center - 20}" width="120" height="160" rx="20" fill="${ac}"/>`;
      break;
    case "box":
    default:
      shape = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${ac}"/>`;
      break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">
    <rect width="640" height="640" fill="${bg}"/>
    ${shape}
    <text x="50%" y="${640 - 60}" font-family="sans-serif" font-size="32" font-weight="700" fill="#222"
      text-anchor="middle" dominant-baseline="middle">${spec.brand} ${spec.name}</text>
    <text x="50%" y="${640 - 24}" font-family="sans-serif" font-size="20" fill="#555"
      text-anchor="middle" dominant-baseline="middle">Photo ${idx}</text>
  </svg>`;
}

async function main(): Promise<void> {
  const fs = await import("node:fs/promises");
  await fs.mkdir(FIXTURE_DIR, { recursive: true });
  for (let i = 0; i < CATALOG.length; i++) {
    const spec = CATALOG[i];
    if (!spec) continue;
    const outPath = path.join(FIXTURE_DIR, `product-${i + 1}.jpg`);
    const svg = Buffer.from(shapeSvg(spec, i + 1));
    await sharp(svg).jpeg({ quality: 80 }).toFile(outPath);
    process.stdout.write(`wrote ${outPath} (${spec.category}: ${spec.brand} ${spec.name})\n`);
  }
}

main().catch((err) => {
  process.stderr.write(`generate-fixtures failed: ${String(err)}\n`);
  process.exit(1);
});
