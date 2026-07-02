"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  message: z.string().trim().min(10, "Tell us a little more about your trip"),
});

export interface FormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: Object.fromEntries(
        Object.entries(parsed.error.flatten().fieldErrors).map(([key, value]) => [
          key,
          value?.[0] ?? "Invalid value",
        ]),
      ),
    };
  }

  await prisma.inquiry.create({
    data: {
      source: "contact_page",
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
    },
  });

  return {
    status: "success",
    message: "Thanks! Our travel team will get back to you within one business day.",
  };
}

const planningInquirySchema = z.object({
  travelType: z.enum(["family", "couple", "solo", "friends", "business"]),
  travelers: z.number().int().min(1).max(20),
  destination: z.string().trim().min(1),
  timing: z.string().trim().min(1),
  budget: z.string().trim().min(1),
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  message: z.string().trim().optional(),
  tourSlug: z.string().trim().optional(),
  tourTitle: z.string().trim().optional(),
});

export type PlanningInquiryInput = z.infer<typeof planningInquirySchema>;

export interface PlanningActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function submitPlanningInquiry(
  input: PlanningInquiryInput,
): Promise<PlanningActionState> {
  const parsed = planningInquirySchema.safeParse(input);

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check your answers and try again.",
    };
  }

  const data = parsed.data;

  await prisma.inquiry.create({
    data: {
      source: "planning_modal",
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message || null,
      travelType: data.travelType,
      travelers: data.travelers,
      destination: data.destination,
      budget: data.budget,
      timing: data.timing,
      tourSlug: data.tourSlug || null,
      tourTitle: data.tourTitle || null,
    },
  });

  return {
    status: "success",
    message: "Thanks! We've received your trip details and will be in touch within one business day.",
  };
}
