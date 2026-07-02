import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { prisma } from "@/lib/db";
import { deleteTestimonial } from "@/app/admin/(dashboard)/testimonials/actions";

export const metadata = { title: "Edit Testimonial" };

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const testimonial = await prisma.testimonial.findUnique({ where: { id } });
  if (!testimonial) notFound();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Edit Testimonial</h1>
          <p className="mt-1 text-sm text-muted-foreground">{testimonial.name}</p>
        </div>
        <DeleteButton
          action={deleteTestimonial.bind(null, id)}
          confirmMessage={`Delete this testimonial from ${testimonial.name}?`}
        />
      </div>
      <div className="mt-6">
        <TestimonialForm testimonial={testimonial} id={id} />
      </div>
    </div>
  );
}
