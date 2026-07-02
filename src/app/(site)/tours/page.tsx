import { TourFilters } from "@/components/tours/TourFilters";
import { CTASection } from "@/components/sections/CTASection";
import { Compass } from "lucide-react";
import { getAllCountries, getAllTags, getAllTours } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ToursPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; tag?: string }>;
}) {
  const params = await searchParams;
  const [tours, countries, tags] = await Promise.all([
    getAllTours(),
    getAllCountries(),
    getAllTags(),
  ]);

  return (
    <>
      <section className="bg-gradient-to-b from-brand-teal-light to-white py-16 dark:from-brand-teal/10 dark:to-background">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <Compass className="h-3.5 w-3.5 text-brand-teal" />
            All Tours
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            Find Your Next Adventure
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Five signature destinations, endless possibilities. Filter by destination,
            interest or budget to find the perfect fit, whoever you&apos;re travelling with.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <TourFilters
            tours={tours}
            countries={countries}
            tags={tags}
            initialCountry={params.country}
            initialTag={params.tag}
          />
        </div>
      </section>

      <CTASection
        headline="Can't Find the Right Fit?"
        subtext="Tell us your dream destination, group size and budget, and we'll put together a custom itinerary just for you."
        primaryCTA="Request a Custom Tour"
      />
    </>
  );
}
