import Link from "next/link";
import Image from "next/image";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Gallery</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {images.length} image{images.length === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/gallery/new"
          className="flex items-center gap-2 rounded-full bg-brand-coral px-5 py-2.5 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark"
        >
          <Plus className="h-4 w-4" />
          Add Image
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <Link
            key={image.id}
            href={`/admin/gallery/${image.id}/edit`}
            className="group overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="relative aspect-video w-full">
              <Image src={image.src} alt={image.alt} fill sizes="360px" className="object-cover" />
            </div>
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">{image.country}</p>
                <p className="line-clamp-1 text-xs text-muted-foreground">{image.alt}</p>
              </div>
              <Pencil className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-blue" />
            </div>
          </Link>
        ))}
        {images.length === 0 ? (
          <p className="col-span-full py-10 text-center text-muted-foreground">
            No gallery images yet.
          </p>
        ) : null}
      </div>
    </div>
  );
}
