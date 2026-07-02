import { TourForm } from "@/components/admin/TourForm";

export const metadata = { title: "Add Tour" };

export default function NewTourPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Add a New Tour</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Fill in the details below to publish a new tour package.
      </p>
      <div className="mt-6">
        <TourForm />
      </div>
    </div>
  );
}
