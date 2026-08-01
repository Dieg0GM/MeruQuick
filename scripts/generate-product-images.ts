/**
 * Generates product images for the landing page hero and
 * storytelling section. Uses sharp + SVG to create realistic
 * looking product silhouettes with category-specific colors.
 *
 * Output: public/products/{slug}.webp
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const OUT_DIR = path.join(ROOT, "public", "products");

interface ProductSpec {
  slug: string;
  title: string;
  category: "tech" | "fashion" | "wearable" | "lifestyle" | "books";
  bg: { r: number; g: number; b: number };
  accent: { r: number; g: number; b: number };
  shape: "phone" | "console" | "shoe" | "watch" | "shirt" | "book";
}

const SPECS: ProductSpec[] = [
  {
    slug: "iphone",
    title: "iPhone",
    category: "tech",
    bg: { r: 245, g: 246, b: 248 },
    accent: { r: 30, g: 30, b: 40 },
    shape: "phone",
  },
  {
    slug: "switch",
    title: "Nintendo Switch",
    category: "tech",
    bg: { r: 240, g: 240, b: 245 },
    accent: { r: 230, g: 35, b: 35 },
    shape: "console",
  },
  {
    slug: "sneakers",
    title: "Sneakers",
    category: "fashion",
    bg: { r: 250, g: 248, b: 244 },
    accent: { r: 240, g: 90, b: 70 },
    shape: "shoe",
  },
  {
    slug: "watch",
    title: "Watch",
    category: "wearable",
    bg: { r: 250, g: 250, b: 250 },
    accent: { r: 20, g: 20, b: 28 },
    shape: "watch",
  },
  {
    slug: "shirt",
    title: "T-shirt",
    category: "fashion",
    bg: { r: 248, g: 245, b: 240 },
    accent: { r: 90, g: 130, b: 200 },
    shape: "shirt",
  },
  {
    slug: "manga",
    title: "Manga",
    category: "books",
    bg: { r: 252, g: 250, b: 246 },
    accent: { r: 35, g: 35, b: 45 },
    shape: "book",
  },
];

function shapeSvg(spec: ProductSpec): string {
  const W = 800;
  const H = 800;
  const cx = W / 2;
  const cy = H / 2;
  const bg = `rgb(${spec.bg.r},${spec.bg.g},${spec.bg.b})`;
  const ac = `rgb(${spec.accent.r},${spec.accent.g},${spec.accent.b})`;
  const ac2 = `rgb(${Math.max(0, spec.accent.r - 30)},${Math.max(0, spec.accent.g - 30)},${Math.max(0, spec.accent.b - 30)})`;
  const ac3 = `rgb(${Math.min(255, spec.accent.r + 20)},${Math.min(255, spec.accent.g + 20)},${Math.min(255, spec.accent.b + 20)})`;

  let body = "";
  switch (spec.shape) {
    case "phone":
      body = `
        <rect x="${cx - 140}" y="${cy - 260}" width="280" height="520" rx="42" fill="${ac}"/>
        <rect x="${cx - 120}" y="${cy - 230}" width="240" height="460" rx="24" fill="${ac2}"/>
        <circle cx="${cx}" cy="${cy + 220}" r="18" fill="${ac3}" opacity="0.6"/>
        <rect x="${cx - 14}" y="${cy - 245}" width="28" height="6" rx="3" fill="${ac3}" opacity="0.6"/>`;
      break;
    case "console":
      body = `
        <rect x="${cx - 280}" y="${cy - 130}" width="560" height="260" rx="20" fill="${ac}"/>
        <rect x="${cx - 220}" y="${cy - 90}" width="440" height="180" rx="8" fill="${ac2}"/>
        <circle cx="${cx - 200}" cy="${cy + 60}" r="22" fill="${ac3}" opacity="0.7"/>
        <circle cx="${cx + 200}" cy="${cy + 60}" r="22" fill="${ac3}" opacity="0.7"/>`;
      break;
    case "shoe":
      body = `
        <path d="M ${cx - 240} ${cy + 60}
                 Q ${cx - 240} ${cy - 60} ${cx - 120} ${cy - 90}
                 L ${cx + 180} ${cy - 60}
                 L ${cx + 240} ${cy}
                 L ${cx + 240} ${cy + 80}
                 L ${cx - 240} ${cy + 80} Z"
              fill="${ac}"/>
        <path d="M ${cx - 120} ${cy - 90} L ${cx - 80} ${cy - 30} L ${cx - 50} ${cy - 90} L ${cx - 20} ${cy - 30} L ${cx + 10} ${cy - 90} L ${cx + 40} ${cy - 30} L ${cx + 70} ${cy - 90} L ${cx + 100} ${cy - 30} L ${cx + 130} ${cy - 60}"
              stroke="${ac2}" stroke-width="3" fill="none"/>`;
      break;
    case "watch":
      body = `
        <rect x="${cx - 80}" y="${cy - 280}" width="160" height="100" rx="14" fill="${ac2}"/>
        <rect x="${cx - 80}" y="${cy + 180}" width="160" height="100" rx="14" fill="${ac2}"/>
        <rect x="${cx - 140}" y="${cy - 180}" width="280" height="360" rx="36" fill="${ac}"/>
        <circle cx="${cx}" cy="${cy}" r="100" fill="${ac2}"/>
        <circle cx="${cx}" cy="${cy}" r="6" fill="${ac3}"/>
        <line x1="${cx}" y1="${cy - 80}" x2="${cx}" y2="${cy - 30}" stroke="${ac3}" stroke-width="4"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + 50}" y2="${cy}" stroke="${ac3}" stroke-width="4"/>`;
      break;
    case "shirt":
      body = `
        <path d="M ${cx - 180} ${cy - 200}
                 L ${cx - 80} ${cy - 260}
                 L ${cx - 50} ${cy - 200}
                 Q ${cx} ${cy - 160} ${cx + 50} ${cy - 200}
                 L ${cx + 80} ${cy - 260}
                 L ${cx + 180} ${cy - 200}
                 L ${cx + 220} ${cy - 140}
                 L ${cx + 160} ${cy - 100}
                 L ${cx + 160} ${cy + 200}
                 L ${cx - 160} ${cy + 200}
                 L ${cx - 160} ${cy - 100}
                 L ${cx - 220} ${cy - 140} Z"
              fill="${ac}"/>
        <path d="M ${cx - 50} ${cy - 200} L ${cx} ${cy - 140} L ${cx + 50} ${cy - 200}"
              stroke="${ac2}" stroke-width="3" fill="none"/>`;
      break;
    case "book":
      body = `
        <rect x="${cx - 160}" y="${cy - 240}" width="320" height="480" rx="6" fill="${ac}"/>
        <rect x="${cx - 160}" y="${cy - 240}" width="14" height="480" fill="${ac2}"/>
        <line x1="${cx + 80}" y1="${cy - 180}" x2="${cx + 80}" y2="${cy + 180}" stroke="${ac2}" stroke-width="2" opacity="0.4"/>
        <line x1="${cx - 80}" y1="${cy - 100}" x2="${cx - 80}" y2="${cy + 100}" stroke="${ac2}" stroke-width="2" opacity="0.4"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="${bg}"/>
    ${body}
    <text x="${cx}" y="${H - 40}" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="28" font-weight="500" fill="#222" text-anchor="middle">${spec.title}</text>
  </svg>`;
}

async function main(): Promise<void> {
  const fs = await import("node:fs/promises");
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const spec of SPECS) {
    const svg = Buffer.from(shapeSvg(spec));
    const outPath = path.join(OUT_DIR, `${spec.slug}.webp`);
    await sharp(svg)
      .resize(800, 800, { fit: "cover" })
      .webp({ quality: 85 })
      .toFile(outPath);
    process.stdout.write(`wrote ${outPath}\n`);
  }
}

main().catch((err) => {
  process.stderr.write(`generate-product-images failed: ${String(err)}\n`);
  process.exit(1);
});
