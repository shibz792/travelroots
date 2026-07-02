"use client";

import { useEffect, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Check,
  CheckCircle2,
  Heart,
  Loader2,
  Minus,
  PartyPopper,
  Plus,
  User,
  Users,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { usePlanning } from "@/components/planning/PlanningProvider";
import { submitPlanningInquiry } from "@/app/actions";

const travelTypes = [
  { value: "family", label: "Family", icon: Users },
  { value: "couple", label: "Couple", icon: Heart },
  { value: "solo", label: "Solo", icon: User },
  { value: "friends", label: "Friends / Group", icon: PartyPopper },
  { value: "business", label: "Business", icon: Briefcase },
] as const;

const timingOptions = ["Within 1 month", "1-3 months", "3-6 months", "Just exploring"];
const budgetOptions = [
  "Under LKR 100,000",
  "LKR 100,000 - 200,000",
  "LKR 200,000+",
  "Not sure yet",
];

const stepLabels = ["Travellers", "Destination", "Timing & Budget", "Your Details"];
const TOTAL_STEPS = stepLabels.length;

function emptyForm() {
  return {
    travelType: "" as string,
    travelers: 2,
    destination: "",
    timing: "",
    budget: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  };
}

export function PlanningModal({ countries }: { countries: string[] }) {
  const { isOpen, prefill, close } = usePlanning();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState(emptyForm());
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- resets the wizard each time it's opened from a new trigger, not a cascading update
      setStep(1);
      setSubmitted(false);
      setError(null);
      setForm({
        ...emptyForm(),
        destination: prefill.destination ?? "",
      });
    }
  }, [isOpen, prefill]);

  function goTo(next: number) {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  }

  function canProceed() {
    if (step === 1) return Boolean(form.travelType);
    if (step === 2) return Boolean(form.destination);
    if (step === 3) return Boolean(form.timing && form.budget);
    return true;
  }

  function handleSubmit() {
    if (!form.name.trim() || form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.phone.trim().length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    setError(null);

    startTransition(async () => {
      const result = await submitPlanningInquiry({
        travelType: form.travelType as (typeof travelTypes)[number]["value"],
        travelers: form.travelers,
        destination: form.destination,
        timing: form.timing,
        budget: form.budget,
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message || undefined,
        tourSlug: prefill.tourSlug,
        tourTitle: prefill.tourTitle,
      });

      if (result.status === "error") {
        setError(result.message ?? "Something went wrong. Please try again.");
        return;
      }
      setSubmitted(true);
    });
  }

  const destinationOptions = [...countries, "Not sure yet"];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-w-full overflow-hidden rounded-3xl p-0 sm:max-w-lg">
        <DialogTitle className="sr-only">Plan your trip</DialogTitle>

        {submitted ? (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <CheckCircle2 className="h-16 w-16 text-brand-teal" />
            </motion.div>
            <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
              You&apos;re all set!
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}! We&apos;ve received your
              trip details and will be in touch within one business day.
            </p>
            <Button
              onClick={close}
              className="mt-6 rounded-full bg-brand-coral px-8 text-white hover:bg-brand-coral-dark"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-br from-brand-teal-light to-white px-6 pb-5 pt-6 dark:from-brand-teal/10 dark:to-transparent">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-blue">
                Plan Your Trip &middot; Step {step} of {TOTAL_STEPS}
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold text-foreground">
                {stepLabels[step - 1]}
              </h2>
              <div className="mt-4 flex gap-1.5">
                {stepLabels.map((label, index) => (
                  <div
                    key={label}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      index < step ? "bg-brand-coral" : "bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden px-6 py-6">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 1 ? (
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Who&apos;s travelling?
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        {travelTypes.map((type) => {
                          const Icon = type.icon;
                          const active = form.travelType === type.value;
                          return (
                            <button
                              key={type.value}
                              type="button"
                              onClick={() => setForm((f) => ({ ...f, travelType: type.value }))}
                              className={`flex flex-col items-center gap-2 rounded-2xl border-2 px-3 py-4 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-brand-coral bg-brand-coral/10 text-brand-coral-dark"
                                  : "border-border text-foreground/70 hover:border-brand-teal/50"
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                              {type.label}
                            </button>
                          );
                        })}
                      </div>

                      <p className="mt-6 text-sm font-semibold text-foreground">
                        Number of travellers
                      </p>
                      <div className="mt-3 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, travelers: Math.max(1, f.travelers - 1) }))
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted"
                          aria-label="Decrease travellers"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-heading text-lg font-bold text-foreground">
                          {form.travelers}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((f) => ({ ...f, travelers: Math.min(20, f.travelers + 1) }))
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-muted"
                          aria-label="Increase travellers"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {step === 2 ? (
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Where would you like to go?
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {destinationOptions.map((country) => {
                          const active = form.destination === country;
                          return (
                            <button
                              key={country}
                              type="button"
                              onClick={() => setForm((f) => ({ ...f, destination: country }))}
                              className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-brand-coral bg-brand-coral/10 text-brand-coral-dark"
                                  : "border-border text-foreground/70 hover:border-brand-teal/50"
                              }`}
                            >
                              {country}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {step === 3 ? (
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        When are you thinking of travelling?
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {timingOptions.map((option) => {
                          const active = form.timing === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setForm((f) => ({ ...f, timing: option }))}
                              className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-brand-coral bg-brand-coral/10 text-brand-coral-dark"
                                  : "border-border text-foreground/70 hover:border-brand-teal/50"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>

                      <p className="mt-6 text-sm font-semibold text-foreground">
                        What&apos;s your rough budget per person?
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {budgetOptions.map((option) => {
                          const active = form.budget === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setForm((f) => ({ ...f, budget: option }))}
                              className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-brand-coral bg-brand-coral/10 text-brand-coral-dark"
                                  : "border-border text-foreground/70 hover:border-brand-teal/50"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {step === 4 ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block text-sm">
                          <span className="font-semibold text-foreground">Full name</span>
                          <input
                            value={form.name}
                            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                            placeholder="Nadeesha Perera"
                            className="admin-input mt-1.5"
                          />
                        </label>
                        <label className="block text-sm">
                          <span className="font-semibold text-foreground">Phone number</span>
                          <input
                            value={form.phone}
                            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                            placeholder="+94 77 123 4567"
                            className="admin-input mt-1.5"
                          />
                        </label>
                      </div>
                      <label className="block text-sm">
                        <span className="font-semibold text-foreground">Email address</span>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="you@example.com"
                          className="admin-input mt-1.5"
                        />
                      </label>
                      <label className="block text-sm">
                        <span className="font-semibold text-foreground">
                          Anything else we should know? (optional)
                        </span>
                        <textarea
                          rows={3}
                          value={form.message}
                          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                          placeholder="Dietary needs, must-see spots, flexible dates..."
                          className="admin-input mt-1.5"
                        />
                      </label>
                      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}
                    </div>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-border bg-muted/40 px-6 py-4">
              {step > 1 ? (
                <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={isPending}>
                  Back
                </Button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS ? (
                <Button
                  onClick={() => goTo(step + 1)}
                  disabled={!canProceed()}
                  className="rounded-full bg-brand-coral px-6 text-white hover:bg-brand-coral-dark disabled:opacity-50"
                >
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isPending}
                  className="rounded-full bg-brand-coral px-6 text-white hover:bg-brand-coral-dark disabled:opacity-70"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  {isPending ? "Sending..." : "Send My Trip Details"}
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
