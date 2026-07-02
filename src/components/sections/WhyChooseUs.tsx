import Image from "next/image";
import { Compass, Heart, PiggyBank, Smile } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

const icons = { PiggyBank, Compass, Heart, Smile } as const;

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20 dark:bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <AnimatedSection direction="left" className="relative">
          <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-xl">
            <Image
              src="/images/site/about-pic.webp"
              alt="Travellers planning their next adventure with Travel Roots"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-brand-lime px-6 py-4 shadow-xl sm:block">
            <p className="font-heading text-2xl font-extrabold text-brand-ink">2016</p>
            <p className="text-xs font-semibold text-brand-ink/70">Trusted since</p>
          </div>
        </AnimatedSection>

        <div>
          <SectionHeading
            eyebrow="Why Choose Us"
            align="left"
            title="Travel Planning, Minus the Stress"
            description="We've spent years turning wish-list destinations into smooth, joyful trips. Here's what that means for you."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {siteConfig.whyChooseUs.map((item, index) => {
              const Icon = icons[item.icon as keyof typeof icons];
              return (
                <AnimatedSection key={item.title} delay={index * 0.08}>
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-teal-light">
                      <Icon className="h-5 w-5 text-brand-teal-dark" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
