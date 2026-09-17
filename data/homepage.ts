import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.png",
    headline: "Make room for better everydays.",
    description:
      "Thoughtful pieces for home, travel, and time outdoors — selected for how they actually get used.",
    ctaText: "Shop the Store",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Home",
    secondaryCtaLink: "/categories/home",
  },
];

export const lifestyleDestinations = [
  {
    id: "home",
    slug: "home",
    title: "Home",
    descriptor: "Quiet objects, better rooms.",
    image: "/lifestyle/home.png",
    href: "/categories/home",
  },
  {
    id: "outdoor",
    slug: "outdoor",
    title: "Outdoor",
    descriptor: "Sunlit hours, simply set.",
    image: "/lifestyle/outdoor.png",
    href: "/categories/outdoor",
  },
  {
    id: "travel",
    slug: "travel",
    title: "Travel",
    descriptor: "Packed light, ready anyway.",
    image: "/lifestyle/travel.png",
    href: "/categories/travel",
  },
  {
    id: "everyday",
    slug: "everyday",
    title: "Everyday",
    descriptor: "The pieces you reach for first.",
    image: "/lifestyle/everyday.png",
    href: "/categories/everyday",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping Over $75",
    description: "Complimentary standard shipping on qualifying U.S. orders.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "A straightforward demo checkout with encrypted-style form fields.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "30-day returns on unused items in original condition.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Email Support",
    description: "Write us at dlhijdhecom@gmail.com with questions about an order.",
  },
  {
    id: "5",
    icon: "star",
    title: "Considered Selection",
    description: "A broad lifestyle mix, chosen for quality and everyday use.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "cream-knit-throw",
  "woven-beach-tote",
  "clear-frame-sunglasses",
  "wood-wick-jar-candle",
  "teal-drawstring-shorts",
  "handmade-stoneware-mug",
] as const;

export const homepageFeaturedSlugs = [
  "chevron-shade-table-lamp",
  "celadon-ceramic-vase",
  "cream-knit-throw",
  "handmade-stoneware-mug",
  "celadon-fluted-plate",
  "round-rope-mirror",
  "glass-bud-vase-set",
  "wood-wick-jar-candle",
] as const;

export const homepageNewArrivalSlugs = [
  "canvas-weekender-duffel",
  "floral-chain-bag",
  "ribbed-travel-tumbler",
  "fringed-cotton-hammock",
  "teal-drawstring-shorts",
  "clear-frame-sunglasses",
  "mustard-travel-backpack",
  "kraft-wrapped-gift-box",
] as const;

export const homepageBestsellerSlugs = [
  "lined-wicker-picnic-basket",
  "woven-beach-tote",
  "brown-leather-bifold",
  "black-ceramic-teapot",
  "compact-bluetooth-speaker",
  "aqua-yoga-mat",
  "leather-messenger-bag",
  "white-ceramic-planter",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Free shipping on orders $75+",
  description: "Standard delivery on qualifying orders within the contiguous United States.",
  buttonText: "Shop Now",
  buttonLink: "/shop",
  image: "/lifestyle/seasonal.png",
};

export const editorialShowcase = {
  title: "Everyday, elevated.",
  description:
    "A well-set table does not need ceremony. Stoneware, glass, and a wooden board — the kind of pieces that make an ordinary morning feel looked after.",
  image: "/lifestyle/editorial.png",
  productSlugs: ["handmade-stoneware-mug", "celadon-ceramic-vase", "wooden-serving-board"] as const,
  ctaText: "Shop Home",
  ctaLink: "/categories/home",
};

export const seasonalFeature = {
  title: "Weekend living.",
  description:
    "A cloth on stone, a basket nearby, and nowhere particular to be. Outdoor pieces for unhurried Florida weekends.",
  image: "/lifestyle/seasonal.png",
  ctaText: "Shop Outdoor",
  ctaLink: "/categories/outdoor",
};

export const aboutSection = {
  title: "Selected for how life actually unfolds.",
  description:
    "DLHI JDH gathers modern goods for contemporary everyday living — home, travel, outdoor hours, and the small personal pieces that travel between them. We look for versatility, considered design, and the kind of quality that holds up to regular use.",
  checklist: [
    "A broad mix across home, travel, outdoor, and everyday",
    "Pieces chosen for usefulness as much as for look",
    "Straightforward shopping from browse to checkout",
    "Packaging and presentation suited to gifting",
  ],
  buttonText: "Read Our Story",
  buttonLink: "/about",
  image: "/banners/about.png",
};

export const featuredCollection = {
  title: "The Home Edit",
  description: "A quieter table, a better lamp, textiles that earn their place.",
  bannerImage: "/lifestyle/home.png",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Outdoor", slug: "outdoor" },
  { label: "Travel", slug: "travel" },
  { label: "Everyday", slug: "everyday" },
];

export const newsletter = {
  title: "Good finds, delivered.",
  description: "New arrivals and seasonal edits — a short note, when there is something worth sharing.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
