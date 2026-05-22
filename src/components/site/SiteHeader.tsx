"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/tours", label: "Tours" },
  { href: "/itinerary-builder", label: "Plan with AI" },
  { href: "/hotel-verification", label: "Hotel Verification" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/85 backdrop-blur-md">
      <div className="container-wide flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-bold text-ink"
          aria-label={`${site.name} home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-terracotta-700 text-white">
            <MapPin className="h-4 w-4" />
          </span>
          <span>
            Wanna<span className="text-terracotta-700">Explore</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition hover:text-terracotta-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/itinerary-builder" className="btn-primary text-sm">
            Get free quote
          </Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-ink/5 bg-cream transition-[max-height] duration-300",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <nav className="container-wide flex flex-col py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base font-medium text-ink/85 border-b border-ink/5 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/itinerary-builder"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4"
          >
            Get free quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
