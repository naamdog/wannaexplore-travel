import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { site } from "@/data/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-terracotta-700 via-terracotta-800 to-lotus py-20 text-white">
      <div className="container-wide grid items-center gap-10 md:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-200">
            Free, no commitment, 12-hour reply
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Tell us what you want. We&apos;ll build the trip — and then we&apos;ll go check the rooms.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-white/85">
            Plan with our AI in under 3 minutes. A real person on our Hanoi team will reply within
            12 hours with a tuned itinerary, a verified hotel list, and a price locked in.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <Link
            href="/itinerary-builder"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-terracotta-800 shadow-lg transition hover:scale-[1.02]"
          >
            <Sparkles className="h-4 w-4" />
            Plan my trip with AI
          </Link>
          <Link
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 underline-offset-4 hover:underline"
          >
            Prefer to chat? WhatsApp the team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
