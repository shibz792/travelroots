"use client";

import { useState, useTransition } from "react";
import {
  saveTestimonial,
  type TestimonialActionState,
} from "@/app/admin/(dashboard)/testimonials/actions";
import type { Testimonial } from "@/generated/prisma/client";

export function TestimonialForm({ testimonial, id }: { testimonial?: Testimonial; id?: string }) {
  const [name, setName] = useState(testimonial?.name ?? "");
  const [location, setLocation] = useState(testimonial?.location ?? "");
  const [quote, setQuote] = useState(testimonial?.quote ?? "");
  const [rating, setRating] = useState(testimonial?.rating?.toString() ?? "5");
  const [trip, setTrip] = useState(testimonial?.trip ?? "");

  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<TestimonialActionState | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveTestimonial(id ?? null, {
        name,
        location,
        quote,
        rating: Number(rating),
        trip,
      });
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-semibold text-foreground">Name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nadeesha & Family"
            className="admin-input mt-1.5"
          />
        </label>
        <label className="block text-sm">
          <span className="font-semibold text-foreground">Location</span>
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Colombo"
            className="admin-input mt-1.5"
          />
        </label>
        <label className="block text-sm">
          <span className="font-semibold text-foreground">Trip</span>
          <input
            required
            value={trip}
            onChange={(e) => setTrip(e.target.value)}
            placeholder="Thailand Tour 4N/5D"
            className="admin-input mt-1.5"
          />
        </label>
        <label className="block text-sm">
          <span className="font-semibold text-foreground">Rating (1-5)</span>
          <input
            required
            type="number"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="admin-input mt-1.5"
          />
        </label>
      </div>

      <label className="block text-sm">
        <span className="font-semibold text-foreground">Quote</span>
        <textarea
          required
          rows={4}
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="admin-input mt-1.5"
        />
      </label>

      {state?.error ? <p className="text-sm font-medium text-destructive">{state.error}</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral px-6 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Saving..." : id ? "Save Changes" : "Add Testimonial"}
      </button>
    </form>
  );
}
