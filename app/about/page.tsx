import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <Image src="/banners/about.png" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="A store for contemporary everyday living">
            <p>
              {company.legalName} is a lifestyle retailer based in Boca Raton, Florida. We select
              products for how they actually get used — at the table, on the patio, packed for a
              weekend, or carried through an ordinary day.
            </p>
            <p className="mt-4">
              The catalog is intentionally broad: home, outdoor, travel, everyday essentials, and
              gifts. What ties it together is a preference for considered design, durable materials,
              and pieces that work across more than one setting.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Thoughtful mix", desc: "Home, travel, outdoor, and personal pieces in one place — not a single-category shop." },
            { title: "Everyday quality", desc: "We look for materials and construction that hold up to regular use, not just a first impression." },
            { title: "Easy to live with", desc: "Versatile forms, quiet palettes, and the kind of convenience that makes a house run better." },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-ivory p-6">
              <h3 className="font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What customers say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Store</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
