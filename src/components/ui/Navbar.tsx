"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig } from "@/data/site";

const toursDropdown = [
  { href: "/tours", label: "All Tours", description: "Browse every destination" },
  { href: "/family-tours", label: "Family Tours", description: "Built for travelling with kids" },
];

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Travel Tips" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ phone }: { phone: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [toursOpen, setToursOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openTours() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setToursOpen(true);
  }

  function scheduleCloseTours() {
    closeTimer.current = setTimeout(() => setToursOpen(false), 150);
  }

  const toursActive = pathname === "/tours" || pathname === "/family-tours";

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors ${
        scrolled
          ? "border-border bg-background/90 backdrop-blur-lg shadow-sm"
          : "border-transparent bg-background/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={168}
            height={42}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={openTours}
            onMouseLeave={scheduleCloseTours}
          >
            <button
              type="button"
              className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                toursActive
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-muted hover:text-foreground"
              }`}
              aria-expanded={toursOpen}
            >
              Tours
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${toursOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {toursOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full w-64 pt-2"
                >
                  <div className="overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-lg">
                    {toursDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-muted"
                      >
                        <p className="text-sm font-semibold text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 text-sm font-semibold text-brand-blue xl:flex"
          >
            <Phone className="h-4 w-4 text-primary" />
            {phone}
          </a>
          <ThemeToggle />
          <Button
            className="rounded-full bg-brand-coral text-white shadow-brand hover:bg-brand-coral-dark"
            render={<Link href="/contact">Start Planning</Link>}
          />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" className="rounded-full" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src={siteConfig.logo}
                    alt={`${siteConfig.name} logo`}
                    width={140}
                    height={35}
                    className="h-8 w-auto"
                  />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    pathname === "/" ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-muted"
                  }`}
                >
                  Home
                </Link>
                {[...toursDropdown, ...navLinks].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      pathname === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-brand-blue hover:bg-muted"
                >
                  <Phone className="h-4 w-4" />
                  {phone}
                </a>
                <Button
                  className="mt-2 rounded-full bg-brand-coral text-white hover:bg-brand-coral-dark"
                  render={
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Start Planning
                    </Link>
                  }
                />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
