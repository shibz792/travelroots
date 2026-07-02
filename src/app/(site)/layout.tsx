import type { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getAllCountries, getSiteSettings } from "@/lib/queries";
import { PlanningProvider } from "@/components/planning/PlanningProvider";
import { PlanningModal } from "@/components/planning/PlanningModal";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `${settings.name} | ${settings.tagline}`;

  return {
    title: {
      default: title,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "Sri Lanka travel agency",
      "outbound tours Sri Lanka",
      "family tours",
      "business travel Sri Lanka",
      "Thailand tour package",
      "Malaysia tour package",
      "Vietnam tour package",
      "Egypt tour package",
      "Azerbaijan tour package",
    ],
    openGraph: {
      type: "website",
      siteName: settings.name,
      title,
      description: settings.description,
      images: [{ url: "/images/site/travelroots-logo-long.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: settings.description,
    },
    icons: {
      icon: "/images/site/TR-favicon.png",
    },
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, countries] = await Promise.all([getSiteSettings(), getAllCountries()]);

  return (
    <PlanningProvider>
      <Navbar phone={settings.phone1} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <PlanningModal countries={countries} />
    </PlanningProvider>
  );
}
