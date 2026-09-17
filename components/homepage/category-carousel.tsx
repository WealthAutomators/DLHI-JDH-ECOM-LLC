"use client";

import Image from "next/image";
import Link from "next/link";
import { lifestyleDestinations } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function CategoryCarousel() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">Shop by lifestyle</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">Four ways to live a little better.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lifestyleDestinations.map((item) => (
            <Link key={item.id} href={item.href} className="group relative block overflow-hidden bg-muted">
              <div className="relative aspect-[3/4]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                  <h3 className="font-display text-2xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-ivory/85">{item.descriptor}</p>
                  <span className="mt-4 inline-block text-[11px] uppercase tracking-[0.16em] underline-offset-4 group-hover:underline">
                    Shop {item.title}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
