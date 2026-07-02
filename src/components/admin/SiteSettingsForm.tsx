"use client";

import { useState, useTransition } from "react";
import { saveSiteSettings, type SettingsActionState } from "@/app/admin/(dashboard)/settings/actions";
import type { SiteSettings } from "@/generated/prisma/client";

export function SiteSettingsForm({ settings }: { settings: SiteSettings }) {
  const [name, setName] = useState(settings.name);
  const [tagline, setTagline] = useState(settings.tagline);
  const [description, setDescription] = useState(settings.description);
  const [foundedYear, setFoundedYear] = useState(settings.foundedYear.toString());
  const [address, setAddress] = useState(settings.address);
  const [phone1, setPhone1] = useState(settings.phone1);
  const [phone2, setPhone2] = useState(settings.phone2 ?? "");
  const [email, setEmail] = useState(settings.email);
  const [hoursWeekday, setHoursWeekday] = useState(settings.hoursWeekday);
  const [hoursSaturday, setHoursSaturday] = useState(settings.hoursSaturday);
  const [facebook, setFacebook] = useState(settings.facebook ?? "");
  const [instagram, setInstagram] = useState(settings.instagram ?? "");
  const [linkedin, setLinkedin] = useState(settings.linkedin ?? "");

  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<SettingsActionState | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveSiteSettings({
        name,
        tagline,
        description,
        foundedYear: Number(foundedYear),
        address,
        phone1,
        phone2: phone2 || undefined,
        email,
        hoursWeekday,
        hoursSaturday,
        facebook: facebook || undefined,
        instagram: instagram || undefined,
        linkedin: linkedin || undefined,
      });
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Brand</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Site name">
            <input required value={name} onChange={(e) => setName(e.target.value)} className="admin-input" />
          </Field>
          <Field label="Founded year">
            <input
              required
              type="number"
              value={foundedYear}
              onChange={(e) => setFoundedYear(e.target.value)}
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
          <Field label="Description (used for SEO)" className="sm:col-span-2">
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Contact Details</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Address" className="sm:col-span-2">
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Primary phone">
            <input
              required
              value={phone1}
              onChange={(e) => setPhone1(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Secondary phone (optional)">
            <input value={phone2} onChange={(e) => setPhone2(e.target.value)} className="admin-input" />
          </Field>
          <Field label="Email">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Weekday hours">
            <input
              required
              value={hoursWeekday}
              onChange={(e) => setHoursWeekday(e.target.value)}
              placeholder="9:00 AM to 6:00 PM"
              className="admin-input"
            />
          </Field>
          <Field label="Saturday hours">
            <input
              required
              value={hoursSaturday}
              onChange={(e) => setHoursSaturday(e.target.value)}
              placeholder="9:00 AM to 1:00 PM"
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-lg font-bold text-foreground">Social Links (optional)</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Facebook URL">
            <input value={facebook} onChange={(e) => setFacebook(e.target.value)} className="admin-input" />
          </Field>
          <Field label="Instagram URL">
            <input value={instagram} onChange={(e) => setInstagram(e.target.value)} className="admin-input" />
          </Field>
          <Field label="LinkedIn URL">
            <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} className="admin-input" />
          </Field>
        </div>
      </section>

      {state?.error ? <p className="text-sm font-medium text-destructive">{state.error}</p> : null}
      {state?.success ? <p className="text-sm font-medium text-brand-teal-dark">Settings saved.</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral px-6 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Saving..." : "Save Settings"}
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
