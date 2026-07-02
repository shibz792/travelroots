import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatLKR } from "@/data/tours";

export const dynamic = "force-dynamic";

export default async function AdminToursPage() {
  const tours = await prisma.tour.findMany({ orderBy: { title: "asc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Tours</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tours.length} tour{tours.length === 1 ? "" : "s"} published
          </p>
        </div>
        <Link
          href="/admin/tours/new"
          className="flex items-center gap-2 rounded-full bg-brand-coral px-5 py-2.5 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark"
        >
          <Plus className="h-4 w-4" />
          Add Tour
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Country</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Featured</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {tours.map((tour) => (
              <tr key={tour.id} className="border-b border-border last:border-0">
                <td className="px-5 py-4 font-semibold text-foreground">{tour.title}</td>
                <td className="px-5 py-4 text-muted-foreground">{tour.country}</td>
                <td className="px-5 py-4 text-muted-foreground">{formatLKR(tour.price)}</td>
                <td className="px-5 py-4">
                  {tour.featured ? (
                    <span className="rounded-full bg-brand-lime/20 px-2.5 py-1 text-xs font-bold text-brand-lime-dark">
                      Featured
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/admin/tours/${tour.id}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-muted"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {tours.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                  No tours yet. Add your first tour to get started.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
