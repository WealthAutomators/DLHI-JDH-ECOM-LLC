import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.png",
    description: "Lighting, tabletop, textiles, and quiet objects for contemporary rooms.",
    productCount: 15,
  },
  {
    id: "2",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.png",
    description: "Picnic, garden, and leisure pieces for time spent outside.",
    productCount: 7,
  },
  {
    id: "3",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.png",
    description: "Bags, totes, and carry-ready accessories for weekends away.",
    productCount: 8,
  },
  {
    id: "4",
    slug: "everyday",
    name: "Everyday",
    image: "/categories/everyday.png",
    description: "Apparel and personal essentials for easy, polished days.",
    productCount: 8,
  },
  {
    id: "5",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.png",
    description: "Small, considered pieces that are easy to wrap and easy to keep.",
    productCount: 6,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
