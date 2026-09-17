"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="border-y border-border bg-card py-16 md:py-24">
      <Container>
        <SectionHeading
          title="Just in"
          subtitle="New pieces for the next few weeks of weather, travel, and table."
          viewMoreLink="/new-arrivals"
        />
        <Carousel slidesToShow={4} className="px-8" showArrows>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
