import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function PromotionalBanner() {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="flex flex-col items-center justify-between gap-4 py-8 text-center md:flex-row md:text-left">
        <div>
          <h2 className="font-display text-2xl md:text-3xl">{promotionalBanner.title}</h2>
          <p className="mt-1 text-sm text-primary-foreground/75">{promotionalBanner.description}</p>
        </div>
        <Link
          href={promotionalBanner.buttonLink}
          className="text-[11px] uppercase tracking-[0.18em] underline underline-offset-4"
        >
          {promotionalBanner.buttonText}
        </Link>
      </Container>
    </section>
  );
}
