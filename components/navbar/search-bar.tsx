"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/data/products";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 6) : [];

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [open]);

  if (!open) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[70]">
      <button className="absolute inset-0 bg-foreground/25" aria-label="Close search" onClick={onClose} />
      <div className="relative mx-auto mt-20 w-full max-w-xl px-4">
        <div className="overflow-hidden border border-border bg-card shadow-lg">
          <form onSubmit={handleSearchSubmit} className="relative border-b border-border">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={inputRef}
              type="search"
              placeholder="Search home, travel, outdoor…"
              className="h-14 rounded-none border-0 bg-transparent pl-11 pr-12 shadow-none focus-visible:ring-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 p-2" onClick={onClose} aria-label="Close search">
              <X className="h-4 w-4" />
            </button>
          </form>
          {searchQuery.trim().length > 0 && (
            <div className="max-h-[60vh] overflow-y-auto py-2">
              {searchResults.length > 0 ? (
                <>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted"
                      onClick={onClose}
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-ivory">
                        <Image src={product.images[0]} alt={product.name} fill className="object-contain p-0.5" sizes="48px" />
                      </div>
                      <div>
                        <p className="text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                      </div>
                    </Link>
                  ))}
                  <button
                    type="button"
                    className="w-full border-t border-border px-4 py-3 text-left text-sm tracking-wide text-foreground"
                    onClick={() => {
                      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
                      onClose();
                    }}
                  >
                    View all results for “{searchQuery}”
                  </button>
                </>
              ) : (
                <div className="px-4 py-6 text-sm text-muted-foreground">No products found for “{searchQuery}”.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchBar() {
  return null;
}
