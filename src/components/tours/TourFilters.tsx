"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { TourCard } from "@/components/ui/TourCard";
import { Button } from "@/components/ui/button";
import type { Tour } from "@/data/tours";

type PriceBand = "all" | "under-100k" | "100k-150k" | "150k-plus";

const priceBands: { value: PriceBand; label: string }[] = [
  { value: "all", label: "Any price" },
  { value: "under-100k", label: "Under LKR 100,000" },
  { value: "100k-150k", label: "LKR 100,000 – 150,000" },
  { value: "150k-plus", label: "LKR 150,000+" },
];

function matchesPriceBand(tour: Tour, band: PriceBand): boolean {
  if (band === "all") return true;
  if (band === "under-100k") return tour.price < 100000;
  if (band === "100k-150k") return tour.price >= 100000 && tour.price <= 150000;
  return tour.price > 150000;
}

export function TourFilters({
  tours,
  countries,
  tags,
  initialCountry,
  initialTag,
}: {
  tours: Tour[];
  countries: string[];
  tags: string[];
  initialCountry?: string;
  initialTag?: string;
}) {
  const [country, setCountry] = useState(initialCountry ?? "all");
  const [tag, setTag] = useState(initialTag ?? "all");
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [familyOnly, setFamilyOnly] = useState(false);

  const filtered = useMemo(() => {
    return tours.filter((t) => {
      if (country !== "all" && t.country !== country) return false;
      if (tag !== "all" && !t.tags.includes(tag)) return false;
      if (!matchesPriceBand(t, priceBand)) return false;
      if (familyOnly && !t.familyFriendly) return false;
      return true;
    });
  }, [tours, country, tag, priceBand, familyOnly]);

  const activeFilterCount = [
    country !== "all",
    tag !== "all",
    priceBand !== "all",
    familyOnly,
  ].filter(Boolean).length;

  function resetFilters() {
    setCountry("all");
    setTag("all");
    setPriceBand("all");
    setFamilyOnly(false);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex items-center gap-2 text-sm font-bold text-brand-blue">
          <SlidersHorizontal className="h-4 w-4" />
          Filter Tours
        </div>

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium focus:border-primary focus:outline-none"
        >
          <option value="all">All Destinations</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium focus:border-primary focus:outline-none"
        >
          <option value="all">All Tags</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={priceBand}
          onChange={(e) => setPriceBand(e.target.value as PriceBand)}
          className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium focus:border-primary focus:outline-none"
        >
          {priceBands.map((band) => (
            <option key={band.value} value={band.value}>
              {band.label}
            </option>
          ))}
        </select>

        <label className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={familyOnly}
            onChange={(e) => setFamilyOnly(e.target.checked)}
            className="h-4 w-4 accent-brand-coral"
          />
          Family-friendly only
        </label>

        {activeFilterCount > 0 ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="ml-auto rounded-full text-muted-foreground"
          >
            <X className="mr-1 h-3.5 w-3.5" />
            Clear filters
          </Button>
        ) : null}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Showing <span className="font-bold text-foreground">{filtered.length}</span> of{" "}
        {tours.length} tours
      </p>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tour, index) => (
            <TourCard key={tour.slug} tour={tour} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-3xl border border-dashed border-border p-12 text-center">
          <p className="font-heading text-lg font-bold text-foreground">
            No tours match those filters yet
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try widening your search, or get in touch and we&apos;ll build a custom itinerary for you.
          </p>
          <Button onClick={resetFilters} className="mt-5 rounded-full bg-brand-blue text-white">
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  );
}
