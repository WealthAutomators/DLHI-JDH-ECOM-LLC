"use client";

import Image from "next/image";
import Link from "next/link";
import { editorialShowcase } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function EditorialShowcase() {
  const products = getProductsBySlugs(editorialShowcase.productSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden bg-muted lg:col-span-7">
            <Image
              src={editorialShowcase.image}
              alt={editorialShowcase.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="flex flex-col justify-between bg-cream px-6 py-10 md:px-10 lg:col-span-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">In the house</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl">{editorialShowcase.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{editorialShowcase.description}</p>
              <Button asChild className="mt-8" size="lg">
                <Link href={editorialShowcase.ctaLink}>{editorialShowcase.ctaText}</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {products.map((product) => (
                <Link key={product.id} href={`/product/${product.slug}`} className="group">
                  <div className="relative aspect-square overflow-hidden bg-ivory">
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="120px" />
                  </div>
                  <p className="mt-2 line-clamp-1 text-xs">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
