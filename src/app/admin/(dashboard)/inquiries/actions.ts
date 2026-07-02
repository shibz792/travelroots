"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

const statusSchema = z.enum(["new", "contacted", "closed"]);

export async function updateInquiryStatus(id: string, status: string) {
  await requireAdmin();
  const parsed = statusSchema.safeParse(status);
  if (!parsed.success) return;

  await prisma.inquiry.update({ where: { id }, data: { status: parsed.data } });
  revalidatePath("/admin/inquiries");
}

export async function deleteInquiry(id: string) {
  await requireAdmin();
  await prisma.inquiry.delete({ where: { id } });
  revalidatePath("/admin/inquiries");
}
