"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatLKR, type Tour } from "@/data/tours";

export function TourCard({ tour, index = 0 }: { tour: Tour; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.08, 0.3), duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group h-full"
    >
      <Link
        href={`/tours/${tour.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-brand"
      >
        <div className="relative h-52 w-full overflow-hidden">
          <Image
            src={tour.heroImage}
            alt={tour.title}
            fill
            sizes="(min-width: 1024px) 380px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            <Badge className="rounded-full bg-white/90 text-brand-blue backdrop-blur">
              {tour.country}
            </Badge>
          </div>
          <div className="absolute right-3 top-3">
            <Badge className="rounded-full bg-brand-coral text-white">{tour.duration}</Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {tour.destination}
          </div>
          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-foreground">
            {tour.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {tour.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {tour.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-brand-teal-light px-2.5 py-1 text-[11px] font-semibold text-brand-teal-dark"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-border pt-4">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {tour.nights}N / {tour.days}D
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">From</p>
              <p className="font-heading text-lg font-extrabold text-brand-blue">
                {formatLKR(tour.price)}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
