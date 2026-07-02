"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveTour, type TourActionState } from "@/app/admin/(dashboard)/tours/actions";
import type { Tour, ItineraryDay, PriceTier } from "@/data/tours";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function TourForm({ tour, id }: { tour?: Tour; id?: string }) {
  const [slug, setSlug] = useState(tour?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(tour));
  const [destination, setDestination] = useState(tour?.destination ?? "");
  const [country, setCountry] = useState(tour?.country ?? "");
  const [title, setTitle] = useState(tour?.title ?? "");
  const [tagline, setTagline] = useState(tour?.tagline ?? "");
  const [summary, setSummary] = useState(tour?.summary ?? "");
  const [heroImage, setHeroImage] = useState(tour?.heroImage ?? "");
  const [images, setImages] = useState((tour?.images ?? []).join("\n"));
  const [price, setPrice] = useState(tour?.price?.toString() ?? "");
  const [childPrice, setChildPrice] = useState(tour?.childPrice?.toString() ?? "");
  const [nights, setNights] = useState(tour?.nights?.toString() ?? "");
  const [days, setDays] = useState(tour?.days?.toString() ?? "");
  const [groupSize, setGroupSize] = useState(tour?.groupSize ?? "");
  const [familyFriendly, setFamilyFriendly] = useState(tour?.familyFriendly ?? true);
  const [featured, setFeatured] = useState(tour?.featured ?? false);
  const [tags, setTags] = useState((tour?.tags ?? []).join("\n"));
  const [highlights, setHighlights] = useState((tour?.highlights ?? []).join("\n"));
  const [inclusions, setInclusions] = useState((tour?.inclusions ?? []).join("\n"));
  const [exclusions, setExclusions] = useState((tour?.exclusions ?? []).join("\n"));
  const [priceTiers, setPriceTiers] = useState<PriceTier[]>(tour?.priceTiers ?? []);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>(
    tour?.itinerary ?? [{ day: 1, title: "", description: "" }],
  );

  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<TourActionState | null>(null);

  function addPriceTier() {
    setPriceTiers((prev) => [...prev, { label: "", price: 0 }]);
  }

  function updatePriceTier(index: number, field: keyof PriceTier, value: string) {
    setPriceTiers((prev) =>
      prev.map((tier, i) =>
        i === index ? { ...tier, [field]: field === "price" ? Number(value) : value } : tier,
      ),
    );
  }

  function removePriceTier(index: number) {
    setPriceTiers((prev) => prev.filter((_, i) => i !== index));
  }

  function addItineraryDay() {
    setItinerary((prev) => [
      ...prev,
      { day: prev.length + 1, title: "", description: "" },
    ]);
  }

  function updateItineraryDay(index: number, field: keyof ItineraryDay, value: string) {
    setItinerary((prev) =>
      prev.map((day, i) => (i === index ? { ...day, [field]: value } : day)),
    );
  }

  function removeItineraryDay(index: number) {
    setItinerary((prev) =>
      prev.filter((_, i) => i !== index).map((day, i) => ({ ...day, day: i + 1 })),
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveTour(id ?? null, {
        slug,
        destination,
        country,
        title,
        tagline,
        summary,
        heroImage,
        images: images.split("\n").map((s) => s.trim()).filter(Boolean),
        price: Number(price),
        childPrice: childPrice ? Number(childPrice) : undefined,
        nights: Number(nights),
        days: Number(days),
        groupSize: groupSize || undefined,
        familyFriendly,
        tags: tags.split("\n").map((s) => s.trim()).filter(Boolean),
        priceTiers,
        highlights: highlights.split("\n").map((s) => s.trim()).filter(Boolean),
        itinerary,
        inclusions: inclusions.split("\n").map((s) => s.trim()).filter(Boolean),
        exclusions: exclusions.split("\n").map((s) => s.trim()).filter(Boolean),
        featured,
      });
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Basics</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Title">
            <input
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="admin-input"
            />
          </Field>
          <Field label="Slug (used in URL)">
            <input
              required
              value={slug}
              onChange={(e) => {
                setSlug(slugify(e.target.value));
                setSlugTouched(true);
              }}
              className="admin-input"
            />
          </Field>
          <Field label="Destination (e.g. Bangkok & Pattaya)">
            <input
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Country">
            <input
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Tagline" className="sm:col-span-2">
            <input
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Summary" className="sm:col-span-2">
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Images</h2>
        <div className="mt-4 grid grid-cols-1 gap-4">
          <Field label="Hero image URL (e.g. /images/tours/thailand-1.jpg)">
            <input
              required
              value={heroImage}
              onChange={(e) => setHeroImage(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Gallery image URLs (one per line)">
            <textarea
              required
              rows={4}
              value={images}
              onChange={(e) => setImages(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Pricing &amp; Duration</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Price per adult (LKR)">
            <input
              required
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Child price (LKR, optional)">
            <input
              type="number"
              min={0}
              value={childPrice}
              onChange={(e) => setChildPrice(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Nights">
            <input
              required
              type="number"
              min={0}
              value={nights}
              onChange={(e) => setNights(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Days">
            <input
              required
              type="number"
              min={1}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Group size note (optional)" className="sm:col-span-2 lg:col-span-4">
            <input
              value={groupSize}
              onChange={(e) => setGroupSize(e.target.value)}
              placeholder="e.g. Maximum 20 people"
              className="admin-input"
            />
          </Field>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Group Pricing Tiers (optional)</h3>
            <button
              type="button"
              onClick={addPriceTier}
              className="flex items-center gap-1 rounded-full bg-brand-teal-light px-3 py-1.5 text-xs font-bold text-brand-teal-dark hover:bg-brand-teal-light/70"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Tier
            </button>
          </div>
          <div className="mt-3 space-y-2">
            {priceTiers.map((tier, index) => (
              <div key={index} className="flex gap-2">
                <input
                  placeholder="Label (e.g. 5+ guests per adult)"
                  value={tier.label}
                  onChange={(e) => updatePriceTier(index, "label", e.target.value)}
                  className="admin-input flex-1"
                />
                <input
                  type="number"
                  min={0}
                  placeholder="Price"
                  value={tier.price}
                  onChange={(e) => updatePriceTier(index, "price", e.target.value)}
                  className="admin-input w-32"
                />
                <button
                  type="button"
                  onClick={() => removePriceTier(index)}
                  className="flex items-center justify-center rounded-xl px-3 text-destructive hover:bg-destructive/10"
                  aria-label="Remove tier"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Tags &amp; Highlights</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Tags (one per line, e.g. Beach, Family Favourite)">
            <textarea
              rows={4}
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Highlights (one per line)">
            <textarea
              rows={4}
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <input
              type="checkbox"
              checked={familyFriendly}
              onChange={(e) => setFamilyFriendly(e.target.checked)}
              className="h-4 w-4 accent-brand-coral"
            />
            Family-friendly
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-brand-coral"
            />
            Featured on homepage
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-foreground">Day-by-Day Itinerary</h2>
          <button
            type="button"
            onClick={addItineraryDay}
            className="flex items-center gap-1 rounded-full bg-brand-teal-light px-3 py-1.5 text-xs font-bold text-brand-teal-dark hover:bg-brand-teal-light/70"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Day
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {itinerary.map((day, index) => (
            <div key={index} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-brand-blue">Day {day.day}</p>
                <button
                  type="button"
                  onClick={() => removeItineraryDay(index)}
                  className="text-destructive hover:opacity-70"
                  aria-label="Remove day"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3">
                <input
                  required
                  placeholder="Day title"
                  value={day.title}
                  onChange={(e) => updateItineraryDay(index, "title", e.target.value)}
                  className="admin-input"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Description"
                  value={day.description}
                  onChange={(e) => updateItineraryDay(index, "description", e.target.value)}
                  className="admin-input"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    placeholder="Meals (optional, e.g. Breakfast, Lunch)"
                    value={day.meals ?? ""}
                    onChange={(e) => updateItineraryDay(index, "meals", e.target.value)}
                    className="admin-input"
                  />
                  <input
                    placeholder="Accommodation (optional)"
                    value={day.accommodation ?? ""}
                    onChange={(e) => updateItineraryDay(index, "accommodation", e.target.value)}
                    className="admin-input"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Inclusions &amp; Exclusions</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="What's included (one per line)">
            <textarea
              rows={5}
              value={inclusions}
              onChange={(e) => setInclusions(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="What's not included (one per line)">
            <textarea
              rows={5}
              value={exclusions}
              onChange={(e) => setExclusions(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      {state?.error ? <p className="text-sm font-medium text-destructive">{state.error}</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral px-6 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Saving..." : id ? "Save Changes" : "Create Tour"}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="font-semibold text-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
