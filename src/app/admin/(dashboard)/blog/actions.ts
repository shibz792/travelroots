"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

const blogInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers and hyphens"),
  title: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  content: z.array(z.string().trim().min(1)).min(1),
  coverImage: z.string().trim().min(1),
  date: z.string().trim().min(1),
  readTime: z.string().trim().min(1),
  category: z.string().trim().min(1),
});

export type BlogInput = z.infer<typeof blogInputSchema>;

export interface BlogActionState {
  error?: string;
}

function revalidateBlogPaths(slug?: string) {
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function saveBlogPost(
  id: string | null,
  input: BlogInput,
): Promise<BlogActionState> {
  await requireAdmin();

  const parsed = blogInputSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid blog post data." };
  }

  const data = parsed.data;
  const record = {
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    coverImage: data.coverImage,
    date: new Date(data.date),
    readTime: data.readTime,
    category: data.category,
  };

  try {
    if (id) {
      await prisma.blogPost.update({ where: { id }, data: record });
    } else {
      await prisma.blogPost.create({ data: record });
    }
  } catch {
    return { error: "A blog post with that slug already exists. Please choose a different slug." };
  }

  revalidateBlogPaths(data.slug);
  redirect("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await requireAdmin();
  const post = await prisma.blogPost.delete({ where: { id } });
  revalidateBlogPaths(post.slug);
  redirect("/admin/blog");
}
