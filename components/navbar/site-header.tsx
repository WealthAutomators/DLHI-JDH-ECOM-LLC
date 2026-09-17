"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar/navbar";
import { cn } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { company } from "@/data/company";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={cn("sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm", scrolled && "shadow-[0_1px_0_rgba(44,42,38,0.06)]")}>
      <div className="border-b border-border/70 bg-cream/80">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:px-6 lg:px-8">
          <p>Free shipping on orders ${FREE_SHIPPING_THRESHOLD}+</p>
          <p className="hidden sm:block">
            {company.address.city}, {company.address.state}
          </p>
          <a href={`mailto:${company.email}`} className="hidden transition-colors hover:text-foreground md:inline">
            {company.email}
          </a>
        </div>
      </div>
      <Navbar />
    </div>
  );
}
