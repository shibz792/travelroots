import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { siteConfig } from "@/data/site";

const exploreLinks = [
  { href: "/tours", label: "All Tours" },
  { href: "/family-tours", label: "Family Tours" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
];

const companyLinks = [
  { href: "/blog", label: "Travel Tips" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export interface FooterSettings {
  name: string;
  foundedYear: number;
  address: string;
  phone1: string;
  phone2: string | null;
  email: string;
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
}

export function Footer({ settings }: { settings: FooterSettings }) {
  const phones = [settings.phone1, settings.phone2].filter(Boolean) as string[];

  return (
    <footer className="relative overflow-hidden border-t border-border bg-brand-ink text-white">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-teal/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-brand-coral/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src={siteConfig.logo}
              alt={`${settings.name} logo`}
              width={168}
              height={42}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Your journey begins with us. Creating journeys worth talking about, trusted since{" "}
              {settings.foundedYear}.
            </p>
            <div className="mt-5 flex gap-3">
              {settings.facebook ? (
                <a
                  href={settings.facebook}
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-teal"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              ) : null}
              {settings.instagram ? (
                <a
                  href={settings.instagram}
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-coral"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              ) : null}
              {settings.linkedin ? (
                <a
                  href={settings.linkedin}
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-blue"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-brand-lime">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-brand-lime">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-brand-lime">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>{settings.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>
                  {phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="block hover:text-white">
                      {phone}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.name} Pvt Ltd. All Rights Reserved.
          </p>
          <p>
            Designed by{" "}
            <a
              href="https://levatahq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/70 hover:text-white"
            >
              Levata
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
