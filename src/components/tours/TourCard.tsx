import Image from "next/image";
import Link from "next/link";
import { Clock, Users, ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Tour } from "@/data/tours";

export function TourCard({ t }: { t: Tour }) {
  return (
    <Link href={`/tours/${t.slug}`} className="card-tour group block overflow-hidden">
      <div className="relative aspect-[4/3]">
        <Image
          src={t.image}
          alt={t.imageAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-terracotta-700 shadow-sm capitalize">
          {t.category}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-jade-700/95 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          Verified hotels
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-ink line-clamp-2">{t.title}</h3>
        <p className="mt-1 text-sm text-ink/65 line-clamp-1">{t.subtitle}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink/65">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t.days} days</span>
          <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {t.groupSize.split("—")[0].trim()}</span>
          <span>{t.pace} pace</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-ink/50">From</p>
            <p className="font-display text-xl font-bold text-ink">
              {formatPrice(t.priceFromUSD)}{" "}
              <span className="text-xs font-normal text-ink/60">/ person</span>
            </p>
          </div>
          <span className="btn-ghost inline-flex">
            Details <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
