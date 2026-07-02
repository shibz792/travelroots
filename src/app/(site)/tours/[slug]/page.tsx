import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, Check, Clock, MapPin, Users, X } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/badge";
import { TourCard } from "@/components/ui/TourCard";
import { PlanTripButton } from "@/components/planning/PlanTripButton";
import { CTASection } from "@/components/sections/CTASection";
import { formatLKR } from "@/data/tours";
import { getAllTours, getTourBySlug } from "@/lib/queries";
import { siteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) return {};

  return {
    title: tour.title,
    description: tour.summary,
    openGraph: {
      title: tour.title,
      description: tour.summary,
      images: [{ url: tour.heroImage }],
    },
  };
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();

  const allTours = await getAllTours();
  const related = allTours.filter((t) => t.slug !== tour.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    touristType: tour.familyFriendly ? "Family" : "Leisure",
    itinerary: tour.itinerary.map((day) => ({
      "@type": "Action",
      name: day.title,
      description: day.description,
    })),
    offers: {
      "@type": "Offer",
      price: tour.price,
      priceCurrency: "LKR",
      url: `${siteUrl}/tours/${tour.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative h-[52vh] min-h-[380px] w-full overflow-hidden">
        <Image
          src={tour.heroImage}
          alt={tour.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-10 lg:px-10">
          <div className="flex flex-wrap gap-2">
            <Badge className="rounded-full bg-white/90 text-brand-blue">{tour.country}</Badge>
            {tour.tags.slice(0, 3).map((t) => (
              <Badge key={t} className="rounded-full bg-brand-coral text-white">
                {t}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 max-w-2xl font-heading text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            {tour.title}
          </h1>
          <p className="mt-3 max-w-xl text-white/85">{tour.tagline}</p>
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.6fr_1fr] lg:px-10">
          <div>
            <div className="flex flex-wrap gap-6 rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                {tour.destination}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                {tour.nights} Nights / {tour.days} Days
              </div>
              {tour.groupSize ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4 text-primary" />
                  {tour.groupSize}
                </div>
              ) : null}
            </div>

            <AnimatedSection className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-foreground">Overview</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{tour.summary}</p>
            </AnimatedSection>

            <AnimatedSection className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-foreground">Trip Highlights</h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tour.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 rounded-2xl bg-brand-teal-light/60 p-4 text-sm text-brand-teal-dark"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection className="mt-10">
              <h2 className="font-heading text-2xl font-bold text-foreground">Day-by-Day Itinerary</h2>
              <ol className="mt-6 space-y-6 border-l-2 border-dashed border-brand-teal/40 pl-6">
                {tour.itinerary.map((day) => (
                  <li key={day.day} className="relative">
                    <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-brand-teal text-[11px] font-bold text-white">
                      {day.day}
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      Day {day.day}: {day.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {day.description}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-brand-blue">
                      {day.meals ? (
                        <span className="rounded-full bg-brand-blue/10 px-3 py-1">
                          Meals: {day.meals}
                        </span>
                      ) : null}
                      {day.accommodation ? (
                        <span className="rounded-full bg-brand-lime/20 px-3 py-1 text-brand-lime-dark">
                          Stay: {day.accommodation}
                        </span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </AnimatedSection>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <AnimatedSection>
                <h2 className="font-heading text-xl font-bold text-foreground">What&apos;s Included</h2>
                <ul className="mt-4 space-y-2.5">
                  {tour.inclusions.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
              <AnimatedSection delay={0.08}>
                <h2 className="font-heading text-xl font-bold text-foreground">Not Included</h2>
                <ul className="mt-4 space-y-2.5">
                  {tour.exclusions.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            </div>

            {tour.images.length > 1 ? (
              <AnimatedSection className="mt-10">
                <h2 className="font-heading text-xl font-bold text-foreground">Gallery</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {tour.images.map((image) => (
                    <div key={image} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={image} alt={tour.title} fill sizes="220px" className="object-cover" />
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            ) : null}
          </div>

          <div>
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-brand">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  From
                </p>
                <p className="font-heading text-3xl font-extrabold text-brand-blue">
                  {formatLKR(tour.price)}
                  <span className="ml-1 text-sm font-medium text-muted-foreground">/ adult</span>
                </p>
                {tour.childPrice ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Children (2-11yrs): {formatLKR(tour.childPrice)}
                  </p>
                ) : null}

                {tour.priceTiers ? (
                  <div className="mt-4 space-y-1.5 border-t border-border pt-4">
                    {tour.priceTiers.map((tier) => (
                      <div key={tier.label} className="flex justify-between text-xs text-muted-foreground">
                        <span>{tier.label}</span>
                        <span className="font-semibold text-foreground">{formatLKR(tier.price)}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays className="h-4 w-4 text-brand-teal" />
                  Flexible dates, trips run year-round
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Ready to book this trip?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Answer a few quick questions and our team will confirm availability within one
                  business day.
                </p>
                <PlanTripButton
                  size="lg"
                  className="mt-5 w-full rounded-full bg-brand-coral text-white hover:bg-brand-coral-dark"
                  prefill={{
                    destination: tour.country,
                    tourSlug: tour.slug,
                    tourTitle: tour.title,
                  }}
                >
                  Inquire About This Tour
                </PlanTripButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-teal-light/40 py-16 dark:bg-muted/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-heading text-2xl font-bold text-foreground">You Might Also Like</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t, index) => (
              <TourCard key={t.slug} tour={t} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline={`Have Questions About ${tour.title}?`}
        subtext="Our travel experts are happy to help you plan every detail, from flights to the right hotel rooms for your group."
        primaryCTA="Contact Us"
        planningPrefill={{
          destination: tour.country,
          tourSlug: tour.slug,
          tourTitle: tour.title,
        }}
      />
    </>
  );
}
