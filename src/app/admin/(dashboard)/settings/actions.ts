"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

const settingsInputSchema = z.object({
  name: z.string().trim().min(1),
  tagline: z.string().trim().min(1),
  description: z.string().trim().min(1),
  foundedYear: z.number().int().min(1900).max(2100),
  address: z.string().trim().min(1),
  phone1: z.string().trim().min(1),
  phone2: z.string().trim().optional(),
  email: z.string().trim().email(),
  hoursWeekday: z.string().trim().min(1),
  hoursSaturday: z.string().trim().min(1),
  facebook: z.string().trim().optional(),
  instagram: z.string().trim().optional(),
  linkedin: z.string().trim().optional(),
});

export type SettingsInput = z.infer<typeof settingsInputSchema>;

export interface SettingsActionState {
  error?: string;
  success?: boolean;
}

export async function saveSiteSettings(input: SettingsInput): Promise<SettingsActionState> {
  await requireAdmin();

  const parsed = settingsInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid settings data." };
  }

  const data = parsed.data;

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      ...data,
      phone2: data.phone2 || null,
      facebook: data.facebook || null,
      instagram: data.instagram || null,
      linkedin: data.linkedin || null,
    },
    update: {
      ...data,
      phone2: data.phone2 || null,
      facebook: data.facebook || null,
      instagram: data.instagram || null,
      linkedin: data.linkedin || null,
    },
  });

  revalidatePath("/", "layout");

  return { success: true };
}
