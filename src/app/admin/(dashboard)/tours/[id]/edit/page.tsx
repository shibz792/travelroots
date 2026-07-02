import { notFound } from "next/navigation";
import { TourForm } from "@/components/admin/TourForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { getTourById } from "@/lib/queries";
import { deleteTour } from "@/app/admin/(dashboard)/tours/actions";

export const metadata = { title: "Edit Tour" };

export default async function EditTourPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tour = await getTourById(id);
  if (!tour) notFound();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Edit Tour</h1>
          <p className="mt-1 text-sm text-muted-foreground">{tour.title}</p>
        </div>
        <DeleteButton
          action={deleteTour.bind(null, id)}
          confirmMessage={`Delete "${tour.title}"? This cannot be undone.`}
        />
      </div>
      <div className="mt-6">
        <TourForm tour={tour} id={id} />
      </div>
    </div>
  );
}
