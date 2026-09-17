import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-layout";

export const metadata = {
  title: "Categories",
  description: "Shop DLHI JDH by home, outdoor, travel, everyday, and gifts.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        title="Shop by Category"
        description="A broad contemporary mix — home, outdoor, travel, everyday, and gifts."
        breadcrumbs={[{ label: "Categories" }]}
      />
      <Container className="pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group">
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="pt-4">
                <h2 className="font-display text-2xl">{category.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-taupe">{category.productCount} products</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
