import { notFound } from "next/navigation";
import { GalleryImageForm } from "@/components/admin/GalleryImageForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { prisma } from "@/lib/db";
import { deleteGalleryImage } from "@/app/admin/(dashboard)/gallery/actions";

export const metadata = { title: "Edit Gallery Image" };

export default async function EditGalleryImagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const image = await prisma.galleryImage.findUnique({ where: { id } });
  if (!image) notFound();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Edit Gallery Image</h1>
          <p className="mt-1 text-sm text-muted-foreground">{image.alt}</p>
        </div>
        <DeleteButton
          action={deleteGalleryImage.bind(null, id)}
          confirmMessage="Delete this image? This cannot be undone."
        />
      </div>
      <div className="mt-6">
        <GalleryImageForm image={image} id={id} sortOrder={image.sortOrder} />
      </div>
    </div>
  );
}
