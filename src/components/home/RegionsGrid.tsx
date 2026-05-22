import Image from "next/image";
import Link from "next/link";
import { regions } from "@/data/regions";
import { ArrowRight, MapPin } from "lucide-react";

export function RegionsGrid() {
  return (
    <section className="bg-cream py-20">
      <div className="container-wide">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Where in Vietnam?</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              North, Centre, South — pick one or stitch them together.
            </h2>
          </div>
          <Link href="/itinerary-builder" className="btn-ghost">
            Not sure yet? Let AI pick for you <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {regions.map((r) => (
            <article key={r.id} className="card-tour overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={r.image}
                  alt={r.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <p className="flex items-center gap-1.5 text-xs font-medium opacity-90">
                    <MapPin className="h-3.5 w-3.5" /> {r.daysRecommended}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">{r.name}</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-ink/75">{r.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {r.highlights.slice(0, 4).map((h) => (
                    <span key={h} className="chip">{h}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
