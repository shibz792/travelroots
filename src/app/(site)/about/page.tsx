import Image from "next/image";
import { Heart } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { siteConfig } from "@/data/site";
import { getSiteSettings } from "@/lib/queries";

const stats = [
  { value: "2016", label: "Founded in" },
  { value: "5+", label: "Signature destinations" },
  { value: "1000+", label: "Happy travellers" },
  { value: "24/7", label: "Support hotline" },
];

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-teal-light to-white py-20 dark:from-brand-teal/10 dark:to-background">
        <div className="hero-blob -left-16 top-0 h-72 w-72 bg-brand-lime/25" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <AnimatedSection direction="left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
                <Heart className="h-3.5 w-3.5 text-brand-coral" />
                Our Story
              </span>
              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight text-foreground sm:text-5xl">
                Turning Travel Dreams Into Real Itineraries Since 2016
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Travel Roots Pvt Ltd was founded with one simple idea: travel planning
                shouldn&apos;t be stressful, whoever you&apos;re travelling with. What started as a
                small Dehiwala-based agency has grown into a trusted travel partner for
                families, couples, solo explorers and business travellers across Sri Lanka.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                From flights and visas to hotels and fully-planned outbound tours, we handle
                the logistics so you can focus on what actually matters: the trip itself.
              </p>
            </AnimatedSection>
            <AnimatedSection direction="right" className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] shadow-xl">
                <Image
                  src="/images/site/hero-flight.webp"
                  alt="Travel Roots helping travellers plan their journey"
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-3xl font-extrabold text-brand-blue">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Mission"
            title="Every Trip Tailored to How You Travel"
            description="We believe the best trips happen when logistics disappear into the background, whether you're travelling with toddlers, grandparents, a partner, or just yourself."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.06}>
                <div className="card-hover h-full rounded-3xl border border-border bg-card p-7">
                  <h3 className="font-heading text-lg font-bold text-brand-blue">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-teal-light/40 py-20 dark:bg-muted/40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <AnimatedSection direction="left" className="relative order-2 lg:order-1">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/site/about-pic.webp"
                alt="Travellers enjoying a Travel Roots planned holiday"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Why Travellers Choose Us"
              align="left"
              title="Competitive Pricing, Genuine Expertise"
              description={`Based at ${settings.address}, our team plans every itinerary with an eye for the details that matter: pacing, meals, comfort, and just the right amount of adventure.`}
            />
          </div>
        </div>
      </section>

      <CTASection
        headline="Let's Plan Your Next Chapter"
        subtext="Reach out and tell us where you're dreaming of, and we'll take care of the rest."
      />
    </>
  );
}
