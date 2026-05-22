import { buildMetadata } from "@/lib/seo";
import { TourFilters } from "@/components/tours/TourFilters";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { CtaBand } from "@/components/home/CtaBand";
import { AiHumanBadge } from "@/components/shared/AiHumanBadge";

export const metadata = buildMetadata({
  title: "Vietnam Tours — Tailor-made & Hotel-verified",
  description:
    "Browse our most-booked Vietnam tours: Classic North, Family Mekong, Honeymoon Coast, South-to-North Grand Tour and Halal-friendly Vietnam. All hotels physically inspected by our Hanoi team.",
  path: "/tours",
});

export default function ToursPage() {
  return (
    <>
      <section className="bg-cream py-16">
        <div className="container-wide max-w-3xl">
          <AiHumanBadge />
          <h1 className="mt-4 font-display text-4xl font-bold text-ink sm:text-5xl">
            Pick a starting point. We&apos;ll tune the rest.
          </h1>
          <p className="mt-4 text-base text-ink/75 sm:text-lg">
            Every tour below is a tested route, not a fixed package. Tell us your days, your pace and
            your interests — our AI rebuilds it and our team in Hanoi verifies every hotel.
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="bg-parchment py-12">
        <div className="container-wide">
          <TourFilters />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
