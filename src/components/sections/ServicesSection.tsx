import { BedDouble, FileCheck2, MapPinned, Plane } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/site";

const icons = { Plane, FileCheck2, MapPinned, BedDouble } as const;
const cardStyles = [
  { bg: "bg-brand-teal-light", icon: "text-brand-teal-dark" },
  { bg: "bg-brand-blue/10", icon: "text-brand-blue" },
  { bg: "bg-brand-coral/10", icon: "text-brand-coral-dark" },
  { bg: "bg-brand-lime/20", icon: "text-brand-lime-dark" },
];

export function ServicesSection() {
  return (
    <section className="bg-white py-20 dark:bg-background" id="services">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="What We Do"
          title="All You Need for Your Journey"
          description="From booking flights to securing visas and planning your dream tours, we've got every trip covered, every step of the way."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[service.icon as keyof typeof icons];
            const style = cardStyles[index % cardStyles.length];
            return (
              <AnimatedSection key={service.slug} delay={index * 0.08} direction="up">
                <div className="card-hover h-full rounded-3xl border border-border bg-card p-7">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${style.bg}`}>
                    <Icon className={`h-7 w-7 ${style.icon}`} />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
