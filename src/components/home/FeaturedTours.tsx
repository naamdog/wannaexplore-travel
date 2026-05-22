import Image from "next/image";
import Link from "next/link";
import { tours } from "@/data/tours";
import { ArrowRight, Clock, Users } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export function FeaturedTours() {
  const featured = tours.slice(0, 3);

  return (
    <section className="bg-white py-20">
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Most-booked this season</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Tailor-made tours, ready in 12 hours.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-ink/70">
              These aren&apos;t packages — they&apos;re starting points. Pick one and we&apos;ll tune
              every day, every meal, every hotel to your group.
            </p>
          </div>
          <Link href="/tours" className="btn-ghost shrink-0">
            See all tours <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((t) => (
            <Link key={t.slug} href={`/tours/${t.slug}`} className="card-tour block overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-terracotta-700 shadow-sm">
                  {t.category[0].toUpperCase() + t.category.slice(1)}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-ink line-clamp-2">{t.title}</h3>
                <p className="mt-1 text-sm text-ink/65 line-clamp-1">{t.subtitle}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink/65">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t.days} days</span>
                  <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> Private</span>
                  <span className="inline-flex items-center gap-1">{t.pace} pace</span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink/50">From</p>
                    <p className="font-display text-xl font-bold text-ink">{formatPrice(t.priceFromUSD)} <span className="text-xs font-normal text-ink/60">/ person</span></p>
                  </div>
                  <span className="btn-ghost inline-flex">
                    Customise <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
