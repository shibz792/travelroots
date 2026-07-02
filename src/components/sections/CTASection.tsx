import Link from "next/link";
import { ArrowRight, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PlanTripButton } from "@/components/planning/PlanTripButton";
import type { PlanningPrefill } from "@/components/planning/PlanningProvider";

export function CTASection({
  headline = "Ready to Start Planning Your Trip?",
  subtext = "Tell us your dream destination and we'll handle flights, visas, hotels and the itinerary, so you can just focus on the fun.",
  primaryCTA = "Start Planning",
  secondaryCTA = "Browse All Tours",
  secondaryHref = "/tours",
  planningPrefill,
}: {
  headline?: string;
  subtext?: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  secondaryHref?: string;
  planningPrefill?: PlanningPrefill;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-coral via-brand-coral to-brand-sun py-16">
      <div className="hero-blob -left-10 -top-10 h-56 w-56 bg-white/20" />
      <div className="hero-blob -bottom-14 right-0 h-64 w-64 bg-white/15" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <AnimatedSection direction="scale">
          <PartyPopper className="mx-auto h-10 w-10 text-white" />
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            {headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/90">
            {subtext}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <PlanTripButton
              size="lg"
              className="rounded-full bg-white px-8 text-base font-bold text-brand-coral-dark hover:bg-white/90"
              prefill={planningPrefill}
            >
              {primaryCTA} <ArrowRight className="ml-1 h-4 w-4" />
            </PlanTripButton>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-2 border-white bg-transparent px-8 text-base font-bold text-white hover:bg-white hover:text-brand-coral-dark"
              render={<Link href={secondaryHref}>{secondaryCTA}</Link>}
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
