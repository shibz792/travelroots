import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { getAllBlogPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-lime/15 to-white py-16 dark:from-brand-lime/10 dark:to-background">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <BookOpen className="h-3.5 w-3.5 text-brand-coral" />
            Travel Tips
          </span>
          <h1 className="mt-5 font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            Advice From Our Travel Experts
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Packing hacks, destination picks and budgeting tips gathered from years of
            planning trips for families, couples, solo travellers and business trips alike.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <AnimatedSection key={post.slug} delay={index * 0.08}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-bold uppercase tracking-wide text-brand-coral">
                      {post.category}
                    </span>
                    <h2 className="mt-2 font-heading text-lg font-bold leading-snug text-foreground">
                      {post.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                      <span>{post.readTime}</span>
                      <span className="flex items-center gap-1 font-semibold text-brand-blue">
                        Read More <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
