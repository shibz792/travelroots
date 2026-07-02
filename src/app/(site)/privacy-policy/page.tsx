import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Travel Roots collects, uses and protects your personal information.",
};

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <section className="bg-white py-16 dark:bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-heading text-4xl font-extrabold text-foreground">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: January 2026</p>

        <div className="prose prose-slate mt-8 max-w-none space-y-6 text-muted-foreground">
          <p>
            Travel Roots Pvt Ltd (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what
            information we collect when you use our website or contact us about a tour, and how
            we use it.
          </p>
          <h2 className="font-heading text-xl font-bold text-foreground">Information We Collect</h2>
          <p>
            When you submit an inquiry or contact form, we collect your name, email address,
            phone number and any trip details you share with us. We use this solely to respond
            to your inquiry and plan your travel arrangements.
          </p>
          <h2 className="font-heading text-xl font-bold text-foreground">How We Use Your Information</h2>
          <p>
            Your information is used to communicate with you about your travel plans, process
            bookings, and improve our services. We do not sell your personal information to
            third parties.
          </p>
          <h2 className="font-heading text-xl font-bold text-foreground">Contact Us</h2>
          <p>
            If you have questions about this policy, please contact us at{" "}
            <a href={`mailto:${settings.email}`} className="text-brand-blue hover:underline">
              {settings.email}
            </a>{" "}
            or call {settings.phone1}.
          </p>
        </div>
      </div>
    </section>
  );
}
