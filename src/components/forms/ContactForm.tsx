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
import { submitContactForm, type FormState } from "@/app/actions";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  message: z.string().trim().min(10, "Please share a few details about your trip"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [result, setResult] = useState<FormState | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => formData.append(key, value));
      const response = await submitContactForm({ status: "idle" }, formData);
      setResult(response);
      if (response.status === "success") reset();
    });
  }

  if (result?.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-brand-teal-light p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-brand-teal-dark" />
        <p className="mt-4 font-heading text-xl font-bold text-brand-teal-dark">Message sent!</p>
        <p className="mt-2 max-w-sm text-sm text-brand-teal-dark/80">{result.message}</p>
        <Button variant="outline" className="mt-6 rounded-full" onClick={() => setResult(null)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Your name" {...register("name")} className="mt-1.5" />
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

      <div>
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about your dream trip..."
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
        size="lg"
        className="w-full rounded-full bg-brand-blue text-white hover:bg-brand-blue-dark sm:w-auto"
      >
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {isPending ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
