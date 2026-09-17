export const collections = [
  {
    slug: "weekend-living",
    title: "Weekend Living",
    description: "Picnic, patio, and the unhurried pieces that make a Saturday feel longer.",
    image: "/lifestyle/seasonal.png",
    productSlugs: [
      "lined-wicker-picnic-basket",
      "round-print-beach-throw",
      "fringed-cotton-hammock",
      "stemmed-wine-glass",
      "wooden-serving-board",
      "woven-beach-tote",
      "teal-drawstring-shorts",
      "two-tone-slide-sandals",
    ],
  },
  {
    slug: "travel-ready",
    title: "Travel Ready",
    description: "Bags, a tumbler, and the small things that make leaving the house simpler.",
    image: "/lifestyle/travel.png",
    productSlugs: [
      "canvas-weekender-duffel",
      "mustard-travel-backpack",
      "olive-canvas-daypack",
      "ribbed-travel-tumbler",
      "waxed-canvas-travel-pack",
      "leather-messenger-bag",
      "clear-frame-sunglasses",
      "burgundy-snapback",
    ],
  },
  {
    slug: "home-refresh",
    title: "Home Refresh",
    description: "Lighting, tabletop, and textiles for rooms that should feel brighter.",
    image: "/lifestyle/home.png",
    productSlugs: [
      "chevron-shade-table-lamp",
      "celadon-ceramic-vase",
      "cream-knit-throw",
      "round-rope-mirror",
      "glass-bud-vase-set",
      "handmade-stoneware-mug",
      "wood-wick-jar-candle",
      "white-ceramic-planter",
    ],
  },
];

export function getCollectionBySlug(slug: string) {
  return collections.find((c) => c.slug === slug);
}
