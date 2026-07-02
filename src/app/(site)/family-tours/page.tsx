import { Baby, Ban, HeartHandshake, Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourCard } from "@/components/ui/TourCard";
import { CTASection } from "@/components/sections/CTASection";
import { getFamilyTours } from "@/lib/queries";

const perks = [
  {
    icon: Baby,
    title: "Flexible Pacing",
    description: "Free days and easy mornings built in, no itinerary that exhausts little legs.",
  },
  {
    icon: HeartHandshake,
    title: "Kid-Friendly Stays",
    description: "We shortlist family rooms and pools so everyone sleeps (and splashes) well.",
  },
  {
    icon: Sparkles,
    title: "Built-In Fun",
    description: "Theme parks, boat days and cave adventures woven into every itinerary.",
  },
  {
    icon: Ban,
    title: "No Hidden Surprises",
    description: "Transparent pricing with clear inclusions, so there's no fine print to worry about.",
  },
];

export const dynamic = "force-dynamic";

export default async function FamilyToursPage() {
  const familyTours = await getFamilyTours();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-lime/20 to-white py-20 dark:from-brand-lime/10 dark:to-background">
        <div className="hero-blob -right-16 top-6 h-72 w-72 bg-brand-coral/20" />
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-brand-coral" />
            Built for Families
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            Adventures Designed Around Nap Times, Not Despite Them
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every Travel Roots tour can be planned with families in mind: flexible schedules,
            kid-friendly stays, and just the right dose of adventure for every age.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk, index) => (
              <AnimatedSection key={perk.title} delay={index * 0.08}>
                <div className="card-hover h-full rounded-3xl border border-border bg-card p-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lime/20">
                    <perk.icon className="h-7 w-7 text-brand-lime-dark" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {perk.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {perk.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-teal-light/40 py-20 dark:bg-muted/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Family Favourites"
            title="Every Tour, Family-Tested"
            description="These are the trips our families rave about most. Pick a destination and let's start planning."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {familyTours.map((tour, index) => (
              <TourCard key={tour.slug} tour={tour} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Let's Plan a Trip Your Kids Will Never Forget"
        subtext="Tell us their ages, your must-sees, and your budget, and we'll design an itinerary that keeps everyone happy."
      />
    </>
  );
}
