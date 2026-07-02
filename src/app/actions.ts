"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  message: z.string().trim().min(10, "Tell us a little more about your trip"),
});

const inquirySchema = contactSchema.extend({
  tourTitle: z.string().trim().min(1),
  travelers: z.coerce.number().int().min(1, "At least 1 traveler is required"),
  preferredDate: z.string().trim().optional(),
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

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    status: "success",
    message: "Thanks! Our travel team will get back to you within one business day.",
  };
}

export async function submitTourInquiry(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = inquirySchema.safeParse(raw);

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

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    status: "success",
    message: `Thanks! We've received your inquiry for ${parsed.data.tourTitle} and will be in touch shortly to plan your family's trip.`,
  };
}
