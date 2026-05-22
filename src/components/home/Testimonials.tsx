import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-parchment py-20">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="eyebrow">In their own words</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            What travellers say after the first night.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <figure
              key={t.id}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
            >
              <Quote className="h-6 w-6 text-terracotta-300" />
              <blockquote className="mt-3 text-sm leading-relaxed text-ink/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 flex items-center justify-between border-t border-ink/5 pt-4">
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/55">{t.origin} · {t.trip}</p>
                </div>
                <div className="flex gap-0.5" aria-label={`${t.rating} of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ink/55">
          Reviews verified from email + WhatsApp threads after the trip. Names abbreviated for privacy.
        </p>
      </div>
    </section>
  );
}
