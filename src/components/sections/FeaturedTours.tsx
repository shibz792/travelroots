import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourCard } from "@/components/ui/TourCard";
import { Button } from "@/components/ui/button";
import { getFeaturedTours } from "@/lib/queries";

export async function FeaturedTours() {
  const tours = await getFeaturedTours();

  return (
    <section className="relative overflow-hidden bg-brand-teal-light/40 py-20 dark:bg-muted/40" id="tours">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Trips"
            align="left"
            title="Adventures Worth Rearranging Your Calendar For"
            description="Handpicked outbound tours across Asia, the Caucasus and the Middle East, each one flexible enough for solo trips, couples, groups or the whole family."
          />
          <Button
            variant="outline"
            className="hidden shrink-0 rounded-full border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white sm:inline-flex"
            render={
              <Link href="/tours">
                View All Tours <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            }
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour, index) => (
            <TourCard key={tour.slug} tour={tour} index={index} />
          ))}
        </div>

        <AnimatedSection className="mt-10 flex justify-center sm:hidden">
          <Button
            className="rounded-full bg-brand-blue text-white"
            render={
              <Link href="/tours">
                View All Tours <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            }
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
