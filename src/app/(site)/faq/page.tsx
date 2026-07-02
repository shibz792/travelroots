import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CTASection } from "@/components/sections/CTASection";
import { getSiteSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about booking tours and travel services with Travel Roots.",
};

const faqs = [
  {
    question: "How far in advance should we book a tour?",
    answer:
      "We recommend booking at least 6-8 weeks ahead for our featured tours, especially during peak travel periods, so we can secure rooms and your preferred travel dates.",
  },
  {
    question: "Can itineraries be customized for children or an easier pace?",
    answer:
      "Absolutely. Every tour can be adjusted for nap schedules, shorter excursion days, or slower-paced sightseeing. Just mention who's travelling when you send an inquiry.",
  },
  {
    question: "Do you plan trips for solo travellers or business trips, not just groups?",
    answer:
      "Yes. Many of our clients travel solo or extend a business trip into a short tour. Tell us your schedule and preferences and we'll build an itinerary around them.",
  },
  {
    question: "What's included in the tour price?",
    answer:
      "Each tour page lists exact inclusions, but most packages cover accommodation, listed meals, guided tours, entrance fees and airport transfers. Flights and visas are usually separate unless stated.",
  },
  {
    question: "Do you offer group discounts?",
    answer:
      "Yes, several of our tours include tiered group pricing. The more travelers in your party, the lower the per-person rate. Check the pricing table on each tour page for details.",
  },
  {
    question: "What if we need to change our travel dates?",
    answer:
      "Contact our support hotline as early as possible. We'll do everything we can to accommodate date changes, subject to hotel and partner availability.",
  },
];

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-teal-light to-white py-16 dark:from-brand-teal/10 dark:to-background">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Can&apos;t find what you&apos;re looking for? Call us at {settings.phone1} or send
            us a message.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="font-heading text-base font-bold text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTASection headline="Still Have Questions?" subtext="Our team is one message away." />
    </>
  );
}
