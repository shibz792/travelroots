import type { MetadataRoute } from "next";
import { getAllBlogPosts, getAllTours } from "@/lib/queries";
import { siteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, blogPosts] = await Promise.all([getAllTours(), getAllBlogPosts()]);

  const staticRoutes = [
    "",
    "/tours",
    "/family-tours",
    "/about",
    "/contact",
    "/blog",
    "/gallery",
    "/faq",
    "/privacy-policy",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const tourRoutes = tours.map((tour) => ({
    url: `${siteUrl}/tours/${tour.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticRoutes, ...tourRoutes, ...blogRoutes];
}
