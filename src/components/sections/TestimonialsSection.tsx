import { Quote, Star } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTestimonials } from "@/lib/queries";

export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  if (testimonials.length === 0) return null;

  return (
    <section className="bg-brand-blue py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Happy Travellers"
          title={<span className="text-white">Stories From the Road</span>}
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-white/70">
          Real trips, real travellers, real smiles.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item, index) => (
            <AnimatedSection key={item.id} delay={index * 0.08} direction="scale">
              <div className="flex h-full flex-col rounded-3xl bg-white/10 p-6 backdrop-blur-sm">
                <Quote className="h-7 w-7 text-brand-lime" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-5 flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-sun text-brand-sun" />
                  ))}
                </div>
                <div className="mt-3 border-t border-white/15 pt-3">
                  <p className="font-heading text-sm font-bold text-white">{item.name}</p>
                  <p className="text-xs text-white/60">
                    {item.location} &middot; {item.trip}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
