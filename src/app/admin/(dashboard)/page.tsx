import Link from "next/link";
import { Compass, Image as ImageIcon, Inbox, MessageSquareQuote, Newspaper } from "lucide-react";
import { prisma } from "@/lib/db";

export default async function AdminDashboardPage() {
  const [newInquiryCount, tourCount, blogCount, galleryCount, testimonialCount] =
    await Promise.all([
      prisma.inquiry.count({ where: { status: "new" } }),
      prisma.tour.count(),
      prisma.blogPost.count(),
      prisma.galleryImage.count(),
      prisma.testimonial.count(),
    ]);

  const cards = [
    { href: "/admin/inquiries", label: "New Inquiries", count: newInquiryCount, icon: Inbox },
    { href: "/admin/tours", label: "Tours", count: tourCount, icon: Compass },
    { href: "/admin/blog", label: "Blog Posts", count: blogCount, icon: Newspaper },
    { href: "/admin/gallery", label: "Gallery Images", count: galleryCount, icon: ImageIcon },
    {
      href: "/admin/testimonials",
      label: "Testimonials",
      count: testimonialCount,
      icon: MessageSquareQuote,
    },
  ];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Manage your tours, content and site settings from here.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <card.icon className="h-6 w-6 text-brand-teal" />
            <p className="mt-4 font-heading text-2xl font-extrabold text-foreground">
              {card.count}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
