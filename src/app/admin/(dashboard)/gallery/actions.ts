"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

const galleryInputSchema = z.object({
  src: z.string().trim().min(1),
  alt: z.string().trim().min(1),
  country: z.string().trim().min(1),
  sortOrder: z.number().int().min(0),
});

export type GalleryInput = z.infer<typeof galleryInputSchema>;

export interface GalleryActionState {
  error?: string;
}

export async function saveGalleryImage(
  id: string | null,
  input: GalleryInput,
): Promise<GalleryActionState> {
  await requireAdmin();

  const parsed = galleryInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid image data." };
  }

  if (id) {
    await prisma.galleryImage.update({ where: { id }, data: parsed.data });
  } else {
    await prisma.galleryImage.create({ data: parsed.data });
  }

  revalidatePath("/gallery");
  redirect("/admin/gallery");
}

export async function deleteGalleryImage(id: string) {
  await requireAdmin();
  await prisma.galleryImage.delete({ where: { id } });
  revalidatePath("/gallery");
  redirect("/admin/gallery");
}
