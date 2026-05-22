"use client";

import { useState } from "react";
import { tours, type Tour } from "@/data/tours";
import { TourCard } from "./TourCard";
import { cn } from "@/lib/utils";

type RegionKey = "all" | "north" | "central" | "south" | "multi";
type CategoryKey = "all" | Tour["category"];

const regionLabels: Record<RegionKey, string> = {
  all: "All regions",
  north: "North",
  central: "Central",
  south: "South",
  multi: "Multi-region",
};

const categoryLabels: Record<CategoryKey, string> = {
  all: "All styles",
  classic: "Classic",
  luxury: "Luxury",
  adventure: "Adventure",
  honeymoon: "Honeymoon",
  family: "Family",
};

export function TourFilters() {
  const [region, setRegion] = useState<RegionKey>("all");
  const [category, setCategory] = useState<CategoryKey>("all");
  const [maxDays, setMaxDays] = useState<number>(20);

  const filtered = tours.filter((t) => {
    if (region !== "all" && t.region !== region) return false;
    if (category !== "all" && t.category !== category) return false;
    if (t.days > maxDays) return false;
    return true;
  });

  return (
    <>
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
        <div className="grid gap-5 md:grid-cols-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/60">Region</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(regionLabels) as RegionKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRegion(k)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                    region === k
                      ? "bg-terracotta-700 text-white"
                      : "bg-cream text-ink/70 hover:bg-terracotta-50"
                  )}
                >
                  {regionLabels[k]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink/60">Style</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(categoryLabels) as CategoryKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCategory(k)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                    category === k
                      ? "bg-jade-700 text-white"
                      : "bg-cream text-ink/70 hover:bg-jade-50"
                  )}
                >
                  {categoryLabels[k]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="days" className="text-xs font-semibold uppercase tracking-wider text-ink/60">
              Max days: <span className="text-terracotta-700">{maxDays}</span>
            </label>
            <input
              id="days"
              type="range"
              min={3}
              max={21}
              value={maxDays}
              onChange={(e) => setMaxDays(Number(e.target.value))}
              className="mt-3 w-full accent-terracotta-700"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-ink/65">
          {filtered.length} {filtered.length === 1 ? "tour" : "tours"} matched
        </p>
      </div>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-xl bg-cream p-8 text-center">
            <p className="text-sm text-ink/70">
              No exact match — but we customise every trip. Tell us what you want and we&apos;ll build it.
            </p>
          </div>
        ) : (
          filtered.map((t) => <TourCard key={t.slug} t={t} />)
        )}
      </div>
    </>
  );
}
