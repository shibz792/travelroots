"use client";

import { useState, useTransition } from "react";
import { saveBlogPost, type BlogActionState } from "@/app/admin/(dashboard)/blog/actions";
import type { BlogPost } from "@/data/blog";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function BlogPostForm({ post, id }: { post?: BlogPost; id?: string }) {
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState((post?.content ?? []).join("\n\n"));
  const [coverImage, setCoverImage] = useState(post?.coverImage ?? "");
  const [date, setDate] = useState(post?.date ?? new Date().toISOString().slice(0, 10));
  const [readTime, setReadTime] = useState(post?.readTime ?? "5 min read");
  const [category, setCategory] = useState(post?.category ?? "");

  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<BlogActionState | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveBlogPost(id ?? null, {
        slug,
        title,
        excerpt,
        content: content
          .split(/\n\s*\n/)
          .map((s) => s.trim())
          .filter(Boolean),
        coverImage,
        date,
        readTime,
        category,
      });
      setState(result);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Title">
            <input
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="admin-input"
            />
          </Field>
          <Field label="Slug (used in URL)">
            <input
              required
              value={slug}
              onChange={(e) => {
                setSlug(slugify(e.target.value));
                setSlugTouched(true);
              }}
              className="admin-input"
            />
          </Field>
          <Field label="Category">
            <input
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Family Travel Tips"
              className="admin-input"
            />
          </Field>
          <Field label="Read time">
            <input
              required
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder="e.g. 5 min read"
              className="admin-input"
            />
          </Field>
          <Field label="Publish date">
            <input
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Cover image URL">
            <input
              required
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="/images/tours/thailand-2.jpg"
              className="admin-input"
            />
          </Field>
          <Field label="Excerpt" className="sm:col-span-2">
            <textarea
              required
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="admin-input"
            />
          </Field>
          <Field label="Content (separate paragraphs with a blank line)" className="sm:col-span-2">
            <textarea
              required
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="admin-input"
            />
          </Field>
        </div>
      </section>

      {state?.error ? <p className="text-sm font-medium text-destructive">{state.error}</p> : null}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-brand-coral px-6 py-3 text-sm font-bold text-white shadow-brand hover:bg-brand-coral-dark disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Saving..." : id ? "Save Changes" : "Publish Post"}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className ?? ""}`}>
      <span className="font-semibold text-foreground">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
