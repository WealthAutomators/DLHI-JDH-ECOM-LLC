import Image from "next/image";
import Link from "next/link";
import { seasonalFeature } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function SeasonalFeature() {
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <Image
        src={seasonalFeature.image}
        alt={seasonalFeature.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/25" />
      <Container className="relative flex min-h-[70vh] items-center py-20">
        <div className="max-w-lg text-ivory">
          <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/80">This season</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl">{seasonalFeature.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-ivory/90">{seasonalFeature.description}</p>
          <Button asChild size="lg" className="mt-8 bg-ivory text-foreground hover:bg-white">
            <Link href={seasonalFeature.ctaLink}>{seasonalFeature.ctaText}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
