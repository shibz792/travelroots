"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitTourInquiry, type FormState } from "@/app/actions";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  travelers: z.number().int().min(1, "At least 1 traveler is required").max(20),
  preferredDate: z.string().trim().optional(),
  message: z.string().trim().min(10, "Tell us a little about your travel plans"),
});

type FormValues = z.infer<typeof schema>;

export function BookingInquiryForm({ tourTitle }: { tourTitle: string }) {
  const [result, setResult] = useState<FormState | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { travelers: 2 },
  });

  function onSubmit(values: FormValues) {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined) formData.append(key, String(value));
      });
      formData.append("tourTitle", tourTitle);

      const response = await submitTourInquiry(
        { status: "idle" },
        formData,
      );
      setResult(response);
      if (response.status === "success") reset({ travelers: 2 });
    });
  }

  if (result?.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-brand-teal-light p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-brand-teal-dark" />
        <p className="mt-3 font-heading text-lg font-bold text-brand-teal-dark">Inquiry sent!</p>
        <p className="mt-1 text-sm text-brand-teal-dark/80">{result.message}</p>
        <Button
          variant="outline"
          className="mt-5 rounded-full"
          onClick={() => setResult(null)}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Nadeesha Perera" {...register("name")} className="mt-1.5" />
          {errors.name ? <p className="mt-1 text-xs text-destructive">{errors.name.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="phone">Phone number</Label>
          <Input id="phone" placeholder="+94 77 123 4567" {...register("phone")} className="mt-1.5" />
          {errors.phone ? <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p> : null}
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email address</Label>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} className="mt-1.5" />
        {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email.message}</p> : null}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="travelers">Number of travelers</Label>
          <Input
            id="travelers"
            type="number"
            min={1}
            max={20}
            {...register("travelers", { valueAsNumber: true })}
            className="mt-1.5"
          />
          {errors.travelers ? (
            <p className="mt-1 text-xs text-destructive">{errors.travelers.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="preferredDate">Preferred travel month</Label>
          <Input id="preferredDate" placeholder="e.g. December 2026" {...register("preferredDate")} className="mt-1.5" />
        </div>
      </div>

      <div>
        <Label htmlFor="message">Tell us about your trip</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="We're a group of 4 (two adults, two kids) looking to travel in..."
          {...register("message")}
          className="mt-1.5"
        />
        {errors.message ? <p className="mt-1 text-xs text-destructive">{errors.message.message}</p> : null}
      </div>

      {result?.status === "error" ? (
        <p className="text-sm font-medium text-destructive">{result.message}</p>
      ) : null}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral text-white hover:bg-brand-coral-dark"
        size="lg"
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {isPending ? "Sending..." : `Inquire About ${tourTitle}`}
      </Button>
    </form>
  );
}
