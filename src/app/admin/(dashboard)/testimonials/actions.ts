"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

const testimonialInputSchema = z.object({
  name: z.string().trim().min(1),
  location: z.string().trim().min(1),
  quote: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5),
  trip: z.string().trim().min(1),
});

export type TestimonialInput = z.infer<typeof testimonialInputSchema>;

export interface TestimonialActionState {
  error?: string;
}

export async function saveTestimonial(
  id: string | null,
  input: TestimonialInput,
): Promise<TestimonialActionState> {
  await requireAdmin();

  const parsed = testimonialInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid testimonial data." };
  }

  if (id) {
    await prisma.testimonial.update({ where: { id }, data: parsed.data });
  } else {
    await prisma.testimonial.create({ data: parsed.data });
  }

  revalidatePath("/");
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/");
  redirect("/admin/testimonials");
}
