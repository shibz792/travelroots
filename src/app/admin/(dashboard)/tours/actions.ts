"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import type { Prisma } from "@/generated/prisma/client";

const itineraryDaySchema = z.object({
  day: z.number().int().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  meals: z.string().trim().optional(),
  accommodation: z.string().trim().optional(),
});

const priceTierSchema = z.object({
  label: z.string().trim().min(1),
  price: z.number().int().min(0),
});

const tourInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  destination: z.string().trim().min(1),
  country: z.string().trim().min(1),
  title: z.string().trim().min(1),
  tagline: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  heroImage: z.string().trim().min(1),
  images: z.array(z.string().trim().min(1)).min(1),
  price: z.number().int().min(0),
  childPrice: z.number().int().min(0).optional(),
  nights: z.number().int().min(0),
  days: z.number().int().min(1),
  groupSize: z.string().trim().optional(),
  familyFriendly: z.boolean(),
  tags: z.array(z.string().trim().min(1)),
  priceTiers: z.array(priceTierSchema),
  highlights: z.array(z.string().trim().min(1)),
  itinerary: z.array(itineraryDaySchema).min(1),
  inclusions: z.array(z.string().trim().min(1)),
  exclusions: z.array(z.string().trim().min(1)),
  featured: z.boolean(),
});

export type TourInput = z.infer<typeof tourInputSchema>;

export interface TourActionState {
  error?: string;
}

function revalidateTourPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/tours");
  revalidatePath("/family-tours");
  if (slug) revalidatePath(`/tours/${slug}`);
}

export async function saveTour(
  id: string | null,
  input: TourInput,
): Promise<TourActionState> {
  await requireAdmin();

  const parsed = tourInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid tour data." };
  }

  const data = parsed.data;
  const duration = `${data.nights}N/${data.days}D`;

  const record = {
    slug: data.slug,
    destination: data.destination,
    country: data.country,
    title: data.title,
    tagline: data.tagline,
    summary: data.summary,
    heroImage: data.heroImage,
    images: data.images,
    price: data.price,
    childPrice: data.childPrice ?? null,
    currency: "LKR",
    duration,
    nights: data.nights,
    days: data.days,
    groupSize: data.groupSize || null,
    familyFriendly: data.familyFriendly,
    tags: data.tags,
    priceTiers: (data.priceTiers.length > 0 ? data.priceTiers : null) as unknown as
      | Prisma.InputJsonValue
      | undefined,
    highlights: data.highlights,
    itinerary: data.itinerary as unknown as Prisma.InputJsonValue,
    inclusions: data.inclusions,
    exclusions: data.exclusions,
    featured: data.featured,
  };

  try {
    if (id) {
      await prisma.tour.update({ where: { id }, data: record });
    } else {
      await prisma.tour.create({ data: record });
    }
  } catch {
    return { error: "A tour with that slug already exists. Please choose a different slug." };
  }

  revalidateTourPaths(data.slug);
  redirect("/admin/tours");
}

export async function deleteTour(id: string) {
  await requireAdmin();
  const tour = await prisma.tour.delete({ where: { id } });
  revalidateTourPaths(tour.slug);
  redirect("/admin/tours");
}
