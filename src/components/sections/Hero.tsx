"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, PartyPopper, Plane, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlanTripButton } from "@/components/planning/PlanTripButton";

export function Hero({ countries }: { countries: string[] }) {
  const router = useRouter();
  const [destination, setDestination] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  function handleSearch() {
    router.push(destination ? `/tours?country=${encodeURIComponent(destination)}` : "/tours");
  }

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-brand-teal-light via-white to-white pb-20 pt-16 sm:pt-20 dark:from-brand-teal/10 dark:via-background dark:to-background"
    >
      <motion.div
        style={{ y }}
        className="hero-blob left-[-10%] top-[-10%] h-80 w-80 bg-brand-teal/30"
      />
      <motion.div
        style={{ y }}
        className="hero-blob right-[-8%] top-10 h-96 w-96 bg-brand-coral/20"
      />
      <div className="hero-blob bottom-[-10%] left-1/3 h-72 w-72 bg-brand-lime/25" />
      <div className="absolute inset-0 bg-dot-grid opacity-[0.15]" />

      <motion.div
        className="absolute right-[8%] top-24 hidden text-brand-sun sm:block"
        animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="h-10 w-10" />
      </motion.div>
      <motion.div
        className="absolute left-[6%] top-1/2 hidden text-brand-coral md:block"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <PartyPopper className="h-9 w-9" />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-blue shadow-sm">
            <Plane className="h-3.5 w-3.5 text-brand-teal" />
            Trusted since 2016 &middot; Dehiwala, Sri Lanka
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] text-foreground sm:text-5xl lg:text-[3.25rem]">
            Creating{" "}
            <span className="text-gradient-brand">Journeys Worth Talking About</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Flights, visas, hotels and unforgettable outbound tours, planned around how you
            travel, not the other way around. Families, couples, solo explorers and business
            trips all welcome.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <PlanTripButton
              size="lg"
              className="rounded-full bg-brand-coral px-8 text-base font-bold text-white shadow-brand hover:bg-brand-coral-dark"
            >
              Start Planning Your Trip <ArrowRight className="ml-1 h-4 w-4" />
            </PlanTripButton>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-2 border-brand-blue px-8 text-base font-bold text-brand-blue hover:bg-brand-blue hover:text-white"
              render={<Link href="/contact">Talk to a Travel Expert</Link>}
            />
          </div>

          <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <p className="font-heading text-2xl font-extrabold text-brand-blue">8+</p>
              <p>Years of adventures</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-extrabold text-brand-blue">5</p>
              <p>Signature destinations</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="font-heading text-2xl font-extrabold text-brand-blue">24/7</p>
              <p>Support hotline</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl">
            <Image
              src="/images/tours/thailand-3.jpg"
              alt="Coral Island boat day in Thailand"
              fill
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-10 hidden rounded-2xl bg-white p-4 shadow-xl sm:block"
          >
            <p className="text-xs font-semibold text-muted-foreground">Featured trip</p>
            <p className="font-heading text-sm font-bold text-brand-blue">Vietnam · Halong Bay Cruise</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -right-4 hidden items-center gap-3 rounded-2xl bg-brand-blue p-4 text-white shadow-xl sm:flex"
          >
            <Sparkles className="h-6 w-6 text-brand-lime" />
            <div>
              <p className="text-xs text-white/70">Traveller favourite</p>
              <p className="font-heading text-sm font-bold">98% happy travellers</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="relative z-10 mx-auto mt-14 max-w-4xl px-6 lg:px-10"
      >
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-4 shadow-xl sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-muted px-4 py-3">
            <MapPin className="h-5 w-5 text-primary" />
            <Select value={destination} onValueChange={(value) => setDestination(value ?? "")}>
              <SelectTrigger className="w-full border-0 bg-transparent p-0 shadow-none focus-visible:ring-0">
                <SelectValue placeholder="Where would you like to go?" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            size="lg"
            onClick={handleSearch}
            className="rounded-2xl bg-brand-teal px-8 text-base font-bold text-white hover:bg-brand-teal-dark"
          >
            <Search className="mr-1 h-4 w-4" />
            Find a Tour
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
