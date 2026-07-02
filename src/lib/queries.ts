import { prisma } from "@/lib/db";
import type { Tour, ItineraryDay, PriceTier } from "@/data/tours";
import type { BlogPost } from "@/data/blog";
import type { GalleryImage } from "@/data/gallery";

function toTour(row: {
  slug: string;
  destination: string;
  country: string;
  title: string;
  tagline: string;
  summary: string;
  heroImage: string;
  images: string[];
  price: number;
  childPrice: number | null;
  currency: string;
  duration: string;
  nights: number;
  days: number;
  groupSize: string | null;
  familyFriendly: boolean;
  tags: string[];
  priceTiers: unknown;
  highlights: string[];
  itinerary: unknown;
  inclusions: string[];
  exclusions: string[];
  featured: boolean;
}): Tour {
  return {
    slug: row.slug,
    destination: row.destination,
    country: row.country,
    title: row.title,
    tagline: row.tagline,
    summary: row.summary,
    heroImage: row.heroImage,
    images: row.images,
    price: row.price,
    childPrice: row.childPrice ?? undefined,
    currency: "LKR",
    duration: row.duration,
    nights: row.nights,
    days: row.days,
    groupSize: row.groupSize ?? undefined,
    familyFriendly: row.familyFriendly,
    tags: row.tags,
    priceTiers: (row.priceTiers as PriceTier[] | null) ?? undefined,
    highlights: row.highlights,
    itinerary: row.itinerary as unknown as ItineraryDay[],
    inclusions: row.inclusions,
    exclusions: row.exclusions,
    featured: row.featured,
  };
}

function toBlogPost(row: {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  date: Date;
  readTime: string;
  category: string;
}): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.coverImage,
    date: row.date.toISOString().slice(0, 10),
    readTime: row.readTime,
    category: row.category,
  };
}

export async function getAllTours(): Promise<Tour[]> {
  const rows = await prisma.tour.findMany({ orderBy: { price: "asc" } });
  return rows.map(toTour);
}

export async function getFeaturedTours(): Promise<Tour[]> {
  const rows = await prisma.tour.findMany({
    where: { featured: true },
    orderBy: { price: "asc" },
  });
  return rows.map(toTour);
}

export async function getFamilyTours(): Promise<Tour[]> {
  const rows = await prisma.tour.findMany({
    where: { familyFriendly: true },
    orderBy: { price: "asc" },
  });
  return rows.map(toTour);
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  const row = await prisma.tour.findUnique({ where: { slug } });
  return row ? toTour(row) : null;
}

export async function getTourById(id: string): Promise<Tour | null> {
  const row = await prisma.tour.findUnique({ where: { id } });
  return row ? toTour(row) : null;
}

export async function getAllTourSlugs(): Promise<string[]> {
  const rows = await prisma.tour.findMany({ select: { slug: true } });
  return rows.map((r) => r.slug);
}

export async function getAllCountries(): Promise<string[]> {
  const rows = await prisma.tour.findMany({ select: { country: true }, distinct: ["country"] });
  return rows.map((r) => r.country).sort();
}

export async function getAllTags(): Promise<string[]> {
  const rows = await prisma.tour.findMany({ select: { tags: true } });
  return Array.from(new Set(rows.flatMap((r) => r.tags))).sort();
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const rows = await prisma.blogPost.findMany({ orderBy: { date: "desc" } });
  return rows.map(toBlogPost);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const row = await prisma.blogPost.findUnique({ where: { slug } });
  return row ? toBlogPost(row) : null;
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  const row = await prisma.blogPost.findUnique({ where: { id } });
  return row ? toBlogPost(row) : null;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const rows = await prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } });
  return rows.map((row) => ({ src: row.src, alt: row.alt, country: row.country }));
}

export async function getTestimonials() {
  return prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (!settings) {
    throw new Error("Site settings have not been seeded yet.");
  }
  return settings;
}
