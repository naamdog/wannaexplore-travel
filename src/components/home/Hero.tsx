import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Star } from "lucide-react";
import { AiHumanBadge } from "@/components/shared/AiHumanBadge";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2400&q=80"
          alt="Sunrise over Ha Long Bay karsts — emerald water and traditional junk boats"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/70" />
      </div>

      <div className="container-wide flex min-h-[88vh] flex-col justify-end pb-16 pt-28 text-cream md:min-h-[92vh] md:pb-24">
        <div className="max-w-3xl">
          <AiHumanBadge />
          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Your dream Vietnam trip — tailored by AI, verified by humans on the ground.
          </h1>
          <p className="mt-6 max-w-2xl text-balance text-base text-cream/90 sm:text-lg">
            Tell us your interests, your days, and your budget. Our AI builds the itinerary in seconds —
            then our team in Hanoi rewrites the parts we don&apos;t trust and walks into every hotel
            before you arrive. No fake reviews. No outdated rooms. No wasted days.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/itinerary-builder" className="btn-primary text-base">
              <Sparkles className="h-4 w-4" />
              Plan my trip with AI — free
            </Link>
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Browse ready-made tours <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 text-xs text-cream/80 sm:text-sm">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-yellow-300 text-yellow-300" />
              ))}
              <span className="ml-1 font-semibold">4.95/5</span>
              <span className="opacity-80">· 127+ reviews</span>
            </div>
            <span aria-hidden className="opacity-40">|</span>
            <span>12-hour response · 100% custom · No deposit to plan</span>
          </div>
        </div>
      </div>
    </section>
  );
}
