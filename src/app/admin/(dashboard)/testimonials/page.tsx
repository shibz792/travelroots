import Link from "next/link";
import { Pencil, Plus, Star } from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Testimonials</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {testimonials.length} testimonial{testimonials.length === 1 ? "" : "s"} shown on the homepage
          </p>
        </div>
        <Link
          href="/admin/testimonials/new"
          className="flex items-center gap-2 rounded-full bg-brand-coral px-5 py-2.5 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {testimonials.map((item) => (
          <Link
            key={item.id}
            href={`/admin/testimonials/${item.id}/edit`}
            className="group rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-brand-sun text-brand-sun" />
                ))}
              </div>
              <Pencil className="h-4 w-4 text-muted-foreground group-hover:text-brand-blue" />
            </div>
            <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
              &ldquo;{item.quote}&rdquo;
            </p>
            <p className="mt-3 text-sm font-bold text-foreground">{item.name}</p>
            <p className="text-xs text-muted-foreground">
              {item.location} &middot; {item.trip}
            </p>
          </Link>
        ))}
        {testimonials.length === 0 ? (
          <p className="col-span-full py-10 text-center text-muted-foreground">
            No testimonials yet.
          </p>
        ) : null}
      </div>
    </div>
  );
}
