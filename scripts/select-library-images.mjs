/**
 * Read-only against ~/Documents/Ecommerce-Product-Library.
 * Selects semantically compatible assets, copies them into public/products,
 * and writes a project-local assignment file.
 */
import { copyFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import {
  search,
  absolutePath,
} from "/Users/solomon/Documents/Ecommerce-Product-Library/scripts/select-image.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DEST = join(ROOT, "public", "products");
const ASSIGNMENTS = join(ROOT, "data", "image-assignments.json");

const PREFERRED = ["lifestyle", "minimal", "neutral", "premium", "studio", "editorial", "modern"];
const PENALIZE = ["dark", "colorful"];

function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rank(asset) {
  const tags = new Set((asset.designTags || []).map((t) => String(t).toLowerCase()));
  let bonus = 0;
  for (const t of PREFERRED) if (tags.has(t)) bonus += 1.2;
  for (const t of PENALIZE) if (tags.has(t)) bonus -= 0.6;
  const vis = String(asset.visualDescription || "").toLowerCase();
  if (vis.includes("bright")) bonus += 0.5;
  if (["white", "cream", "beige", "linen", "natural", "oak", "stone"].some((w) => vis.includes(w))) bonus += 0.4;
  return (asset.matchScore || 0) + bonus;
}

function pickFrom(query, used, seed) {
  const rand = mulberry32(seed);
  const results = search(query, { limit: 40, avoid: [...used] });
  if (!results.length) return null;
  const top = Math.max(...results.map((r) => r.matchScore));
  const band = results.filter((r) => r.matchScore >= top * 0.8);
  const scored = band
    .map((r) => ({ ...r, styleRank: rank(r) }))
    .sort((a, b) => b.styleRank - a.styleRank || b.matchScore - a.matchScore);
  const elite = scored.filter((r) => r.styleRank >= scored[0].styleRank - 1.5);
  const pool = elite.length ? elite : scored;
  return pool[Math.floor(rand() * pool.length)];
}

function validate(absPath) {
  if (!existsSync(absPath)) return { ok: false, reason: "missing" };
  const st = statSync(absPath);
  if (!st.size || st.size < 4000) return { ok: false, reason: `empty-or-tiny (${st.size})` };
  try {
    const out = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", "-g", "format", absPath], {
      encoding: "utf8",
    });
    const width = Number((out.match(/pixelWidth:\s+(\d+)/) || [])[1]);
    const height = Number((out.match(/pixelHeight:\s+(\d+)/) || [])[1]);
    const format = ((out.match(/format:\s+(\w+)/) || [])[1] || "").toLowerCase();
    if (!width || !height || width < 320 || height < 320) return { ok: false, reason: `bad-dims ${width}x${height}` };
    if (!["jpeg", "jpg", "png", "webp"].includes(format)) return { ok: false, reason: `bad-format ${format}` };
    return { ok: true, width, height, format, bytes: st.size };
  } catch (err) {
    return { ok: false, reason: String(err) };
  }
}

const CONCEPTS = [
  { slug: "linen-table-lamp", query: "table lamp", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "ceramic-vessel-vase", query: "vase", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "linen-lounge-cushion", query: "cushion", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "cotton-throw-blanket", query: "throw blanket", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "seagrass-storage-basket", query: "storage basket", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "quiet-wall-clock", query: "wall clock", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "terracotta-plant-pot", query: "plant pot", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "wood-serving-tray", query: "serving tray", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "amber-glass-candle", query: "candle", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "oak-picture-frame", query: "picture frame", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "everyday-ceramic-mug", query: "ceramic mug", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "stemmed-wine-glass", query: "wine glass", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "stoneware-dinner-plate", query: "dinner plate", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "walnut-cutting-board", query: "cutting board", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "stoneware-teapot", query: "teapot", category: "Home", categorySlug: "home", skuPrefix: "HM" },
  { slug: "woven-picnic-blanket", query: "picnic blanket", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "wicker-picnic-basket", query: "picnic basket", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "canvas-leisure-hammock", query: "hammock", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "galvanized-watering-can", query: "watering can", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "garden-hand-tool-set", query: "garden tools", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "insulated-outdoor-bottle", query: "insulated bottle", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "cedar-bird-feeder", query: "bird feeder", category: "Outdoor", categorySlug: "outdoor", skuPrefix: "OD" },
  { slug: "canvas-weekender", query: "weekender bag", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "canvas-market-tote", query: "beach bag", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "leather-crossbody", query: "crossbody bag", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "canvas-daypack", query: "daypack", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "leather-luggage-tag", query: "luggage tag", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "carry-on-suitcase", query: "suitcase", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "everyday-messenger-bag", query: "messenger bag", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "insulated-travel-tumbler", query: "travel tumbler", category: "Travel", categorySlug: "travel", skuPrefix: "TR" },
  { slug: "polarized-sunglasses", query: "sunglasses", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "slim-leather-wallet", query: "leather wallet", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "washed-cotton-cap", query: "baseball cap", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "organic-cotton-tee", query: "cotton t-shirt", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "easy-linen-shorts", query: "casual shorts", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "leather-slide-sandals", query: "sandals", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "natural-rubber-yoga-mat", query: "yoga mat", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "ceramic-jewelry-dish", query: "jewelry dish", category: "Everyday", categorySlug: "everyday", skuPrefix: "EV" },
  { slug: "linen-gift-box", query: "gift box", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
  { slug: "walnut-chess-set", query: "chess set", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
  { slug: "linen-hardcover-notebook", query: "notebook", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
  { slug: "brass-fountain-pen", query: "fountain pen", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
  { slug: "linen-playing-cards", query: "playing cards", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
  { slug: "portable-room-speaker", query: "bluetooth speaker", category: "Gifts", categorySlug: "gifts", skuPrefix: "GF" },
];

mkdirSync(DEST, { recursive: true });

const used = new Set();
const assignments = [];
const failures = [];
const skuCounters = {};

CONCEPTS.forEach((concept, index) => {
  const asset = pickFrom(concept.query, used, 20260916 + index * 97);
  if (!asset) {
    failures.push({ slug: concept.slug, query: concept.query, reason: "no-match" });
    return;
  }
  const abs = absolutePath(asset);
  const check = validate(abs);
  if (!check.ok) {
    failures.push({ slug: concept.slug, query: concept.query, id: asset.id, reason: check.reason });
    return;
  }
  used.add(asset.id);
  skuCounters[concept.skuPrefix] = (skuCounters[concept.skuPrefix] || 0) + 1;
  const sku = `DLH-${concept.skuPrefix}-${String(skuCounters[concept.skuPrefix]).padStart(3, "0")}`;
  const destName = `${concept.slug}.jpg`;
  const destPath = join(DEST, destName);
  copyFileSync(abs, destPath);
  const copied = validate(destPath);
  if (!copied.ok) {
    failures.push({ slug: concept.slug, query: concept.query, id: asset.id, reason: `copy-invalid ${copied.reason}` });
    return;
  }
  assignments.push({
    slug: concept.slug,
    query: concept.query,
    category: concept.category,
    categorySlug: concept.categorySlug,
    sku,
    assetId: asset.id,
    libraryName: asset.name,
    productType: asset.productType,
    libraryCategory: asset.category,
    subcategory: asset.subcategory,
    description: asset.description,
    visualDescription: asset.visualDescription,
    materials: asset.materials || [],
    tags: asset.tags || [],
    designTags: asset.designTags || [],
    attributes: asset.attributes || [],
    libraryPath: asset.path,
    filename: asset.filename,
    publicPath: `/products/${destName}`,
    width: copied.width,
    height: copied.height,
    bytes: copied.bytes,
  });
});

writeFileSync(
  ASSIGNMENTS,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      source: "~/Documents/Ecommerce-Product-Library",
      totalRequested: CONCEPTS.length,
      totalAssigned: assignments.length,
      failures,
      usedAssetIds: [...used],
      assignments,
    },
    null,
    2
  )
);

console.log(`assigned ${assignments.length}/${CONCEPTS.length}`);
if (failures.length) {
  console.log("FAILURES");
  for (const f of failures) console.log(f);
}
const counts = {};
for (const a of assignments) counts[a.assetId] = (counts[a.assetId] || 0) + 1;
const dups = Object.entries(counts).filter(([, n]) => n > 1);
console.log("duplicate assets", dups.length);
for (const a of assignments) {
  console.log(`${a.slug.padEnd(32)} ${a.assetId}  ${a.libraryName}  ${a.productType}  ${a.publicPath}`);
}
