import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const metadata = { title: "Add Testimonial" };

export default function NewTestimonialPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Add a Testimonial</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Share a happy traveller&apos;s story on the homepage.
      </p>
      <div className="mt-6">
        <TestimonialForm />
      </div>
    </div>
  );
}
