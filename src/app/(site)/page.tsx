import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { getAllCountries, getSiteSettings } from "@/lib/queries";
import { siteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [countries, settings] = await Promise.all([getAllCountries(), getSiteSettings()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: settings.name,
    url: siteUrl,
    description: settings.description,
    telephone: settings.phone1,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressCountry: "LK",
    },
    sameAs: [settings.facebook, settings.instagram, settings.linkedin].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero countries={countries} />
      <ServicesSection />
      <FeaturedTours />
      <WhyChooseUs />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
