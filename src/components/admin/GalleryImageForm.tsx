"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import {
  saveGalleryImage,
  type GalleryActionState,
} from "@/app/admin/(dashboard)/gallery/actions";
import type { GalleryImage } from "@/data/gallery";

export function GalleryImageForm({
  image,
  id,
  sortOrder,
}: {
  image?: GalleryImage;
  id?: string;
  sortOrder?: number;
}) {
  const [src, setSrc] = useState(image?.src ?? "");
  const [alt, setAlt] = useState(image?.alt ?? "");
  const [country, setCountry] = useState(image?.country ?? "");

  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<GalleryActionState | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveGalleryImage(id ?? null, {
        src,
        alt,
        country,
        sortOrder: sortOrder ?? 0,
      });
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6">
      <label className="block text-sm">
        <span className="font-semibold text-foreground">Image URL</span>
        <input
          required
          value={src}
          onChange={(e) => setSrc(e.target.value)}
          placeholder="/images/tours/thailand-1.jpg"
          className="admin-input mt-1.5"
        />
      </label>

      {src ? (
        <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-xl border border-border">
          <Image src={src} alt={alt || "Preview"} fill sizes="400px" className="object-cover" />
        </div>
      ) : null}

      <label className="block text-sm">
        <span className="font-semibold text-foreground">Alt text / caption</span>
        <input
          required
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          placeholder="Family exploring Bangkok, Thailand"
          className="admin-input mt-1.5"
        />
      </label>

      <label className="block text-sm">
        <span className="font-semibold text-foreground">Country</span>
        <input
          required
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Thailand"
          className="admin-input mt-1.5"
        />
      </label>

      {state?.error ? <p className="text-sm font-medium text-destructive">{state.error}</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral px-6 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Saving..." : id ? "Save Changes" : "Add Image"}
      </button>
    </form>
  );
}
