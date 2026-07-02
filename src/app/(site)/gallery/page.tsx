import { Camera } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CTASection } from "@/components/sections/CTASection";
import { getGalleryImages } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-coral/10 to-white py-16 dark:from-brand-coral/10 dark:to-background">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <Camera className="h-3.5 w-3.5 text-brand-coral" />
            Happy Travellers
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            Moments From Our Travellers&apos; Adventures
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            A peek at the smiles, sights and shared moments from everyone who&apos;s travelled
            with us.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <GalleryGrid images={images} />
        </div>
      </section>

      <CTASection
        headline="Ready to Make Your Own Travel Memories?"
        subtext="Your next adventure could be the next photo on this wall."
      />
    </>
  );
}
