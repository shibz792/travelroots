import { Clock, Mail, MapPin, MessageCircleHeart, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ContactForm } from "@/components/forms/ContactForm";
import { getSiteSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phones = [settings.phone1, settings.phone2].filter(Boolean) as string[];
  const hours = [
    { days: "Monday to Friday", time: settings.hoursWeekday },
    { days: "Saturday", time: settings.hoursSaturday },
  ];
  const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`;

  return (
    <>
      <section className="bg-gradient-to-b from-brand-teal-light to-white py-16 dark:from-brand-teal/10 dark:to-background">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <MessageCircleHeart className="h-3.5 w-3.5 text-brand-coral" />
            Let&apos;s Talk Travel
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            We&apos;d Love to Plan Your Next Trip
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Questions about a tour, or ready to start planning? Drop us a message and our
            travel team will get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_1.2fr] lg:px-10">
          <AnimatedSection direction="left" className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-heading text-lg font-bold text-foreground">Contact Details</h2>
              <ul className="mt-5 space-y-5">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Office Address</p>
                    <p className="text-sm text-muted-foreground">{settings.address}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Phone</p>
                    {phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="block text-sm text-muted-foreground hover:text-brand-blue"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-sm text-muted-foreground hover:text-brand-blue"
                    >
                      {settings.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Business Hours</p>
                    {hours.map((hour) => (
                      <p key={hour.days} className="text-sm text-muted-foreground">
                        {hour.days}: {hour.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Travel Roots office location"
                src={mapEmbedSrc}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-brand">
              <h2 className="font-heading text-xl font-bold text-foreground">Send Us a Message</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in the form and we&apos;ll be in touch shortly.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
