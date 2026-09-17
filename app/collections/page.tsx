import Link from "next/link";
import Image from "next/image";
import { collections } from "@/data/collections";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-layout";

export const metadata = {
  title: "Collections",
  description: "Curated DLHI JDH edits for weekend living, travel, and a home refresh.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        title="Collections"
        description="Smaller edits pulled from the full store — useful when you know the kind of day you’re shopping for."
        breadcrumbs={[{ label: "Collections" }]}
      />
      <Container className="pb-20">
        <div className="grid gap-8 md:grid-cols-3">
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h2 className="mt-4 font-display text-2xl">{collection.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{collection.description}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
