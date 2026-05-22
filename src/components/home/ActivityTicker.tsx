"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

type Activity = { who: string; what: string; ago: string };

const seed: Activity[] = [
  { who: "Sarah from London", what: "is planning a 10-day honeymoon in Hoi An & Phu Quoc", ago: "2 minutes ago" },
  { who: "Marco from Rome", what: "just downloaded the North Vietnam draft itinerary", ago: "8 minutes ago" },
  { who: "The Khalifa family", what: "requested a halal-friendly 8-day trip", ago: "14 minutes ago" },
  { who: "Liam from Sydney", what: "asked us to verify a Sapa eco-lodge", ago: "22 minutes ago" },
  { who: "Priya from Mumbai", what: "approved her South-to-North itinerary", ago: "29 minutes ago" },
  { who: "Hannah from Berlin", what: "swapped a Mekong cruise for a beach day on Phu Quoc", ago: "41 minutes ago" },
];

export function ActivityTicker() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % seed.length), 4500);
    return () => clearInterval(id);
  }, []);

  const item = seed[i];

  return (
    <div className="bg-jade-50 py-3">
      <div className="container-wide flex items-center justify-center gap-3 text-xs text-jade-900 sm:text-sm" role="status" aria-live="polite">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-600 opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-jade-700" />
        </span>
        <Sparkles className="hidden h-4 w-4 sm:block" />
        <span className="truncate"><strong>{item.who}</strong> {item.what} · <span className="opacity-70">{item.ago}</span></span>
      </div>
    </div>
  );
}
