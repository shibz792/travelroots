"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { GalleryImage } from "@/data/gallery";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);

  const countries = ["All", ...Array.from(new Set(images.map((img) => img.country)))];
  const filtered = filter === "All" ? images : images.filter((img) => img.country === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {countries.map((country) => (
          <button
            key={country}
            type="button"
            onClick={() => setFilter(country)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === country
                ? "bg-brand-coral text-white"
                : "bg-muted text-muted-foreground hover:bg-brand-teal-light"
            }`}
          >
            {country}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((image, index) => (
          <button
            key={image.src + index}
            type="button"
            onClick={() => setActive(index)}
            className="group mb-4 block w-full overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-left text-sm font-semibold text-white">{image.alt}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent showCloseButton={false} className="max-w-3xl border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">
            {active !== null ? filtered[active]?.alt : "Gallery image"}
          </DialogTitle>
          {active !== null ? (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Image
                src={filtered[active].src}
                alt={filtered[active].alt}
                fill
                sizes="768px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="font-heading text-sm font-semibold text-white">
                  {filtered[active].alt}
                </p>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
