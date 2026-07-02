import { GalleryImageForm } from "@/components/admin/GalleryImageForm";
import { prisma } from "@/lib/db";

export const metadata = { title: "Add Gallery Image" };

export default async function NewGalleryImagePage() {
  const count = await prisma.galleryImage.count();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Add a Gallery Image</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Add a photo to the public gallery page.
      </p>
      <div className="mt-6">
        <GalleryImageForm sortOrder={count} />
      </div>
    </div>
  );
}
