"use client";

import { useState } from "react";
import { MapPin, Calendar, Wallet, Users, Utensils, CheckCircle, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type FormData = {
  regions: string[];
  days: number;
  budget: string;
  hotelCategory: string;
  groupType: string;
  travelers: number;
  interests: string[];
  dietary: string[];
  optionals: string[];
};

const initialForm: FormData = {
  regions: [],
  days: 7,
  budget: "",
  hotelCategory: "",
  groupType: "",
  travelers: 2,
  interests: [],
  dietary: [],
  optionals: [],
};

const REGIONS = [
  { id: "north", label: "North Vietnam", sub: "Hanoi · Ha Long · Sapa", icon: "🏔️" },
  { id: "central", label: "Central Vietnam", sub: "Hoi An · Hue · Da Nang", icon: "🏮" },
  { id: "south", label: "South Vietnam", sub: "Saigon · Mekong · Phu Quoc", icon: "🛶" },
];

const BUDGETS = [
  { id: "budget", label: "Budget", sub: "$50–80/day", icon: "💚" },
  { id: "comfort", label: "Comfort", sub: "$80–150/day", icon: "🌿" },
  { id: "premium", label: "Premium", sub: "$150–250/day", icon: "✨" },
  { id: "luxury", label: "Luxury", sub: "$250+/day", icon: "👑" },
];

const HOTEL_CATEGORIES = [
  { id: "3star", label: "3-star", sub: "Clean, central, reliable" },
  { id: "4star", label: "4-star", sub: "Excellent value for comfort" },
  { id: "5star", label: "5-star", sub: "Full service luxury" },
  { id: "boutique", label: "Boutique", sub: "Local character & design" },
];

const GROUP_TYPES = [
  { id: "solo", label: "Solo traveller", icon: "🧳" },
  { id: "couple", label: "Couple", icon: "💑" },
  { id: "family", label: "Family with kids", icon: "👨‍👩‍👧‍👦" },
  { id: "group", label: "Group", icon: "👥" },
];

const INTERESTS = [
  "History & culture", "Beaches", "Food & street food", "Adventure & trekking",
  "Photography", "Nature", "Nightlife", "Shopping", "Wellness & spa", "Cooking classes",
];

const DIETARY = [
  "No restrictions", "Halal", "Vegetarian", "Vegan", "Gluten-free", "No seafood",
];

const OPTIONALS = [
  "Snorkelling / diving", "Boat trips", "Kayaking", "Cycling tours",
  "Cooking classes", "Night markets", "Motorcycle tours", "Water puppet show",
];

function ToggleChip({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition",
        checked
          ? "border-terracotta-700 bg-terracotta-700 text-white shadow-sm"
          : "border-ink/15 bg-white text-ink/70 hover:border-terracotta-400 hover:text-terracotta-700"
      )}
    >
      {label}
    </button>
  );
}

function SummaryCard({ data }: { data: FormData }) {
  if (!data.regions.length && !data.budget) return null;
  return (
    <div className="rounded-2xl bg-jade-50 p-5 ring-1 ring-jade-200 text-sm space-y-2">
      <p className="font-semibold text-jade-800 flex items-center gap-1.5">
        <Sparkles className="h-4 w-4" /> Your trip so far
      </p>
      {!!data.regions.length && <p className="text-jade-700">📍 {data.regions.join(", ")}</p>}
      {data.days > 0 && <p className="text-jade-700">📅 {data.days} days</p>}
      {data.budget && <p className="text-jade-700">💰 {data.budget} budget</p>}
      {data.hotelCategory && <p className="text-jade-700">🏨 {data.hotelCategory} hotel</p>}
      {data.groupType && <p className="text-jade-700">👥 {data.groupType} · {data.travelers} traveller{data.travelers > 1 ? "s" : ""}</p>}
      {!!data.interests.length && <p className="text-jade-700">❤️ {data.interests.slice(0, 3).join(", ")}{data.interests.length > 3 ? " +more" : ""}</p>}
    </div>
  );
}

const STEPS = [
  { label: "Destinations", icon: <MapPin className="h-5 w-5" /> },
  { label: "Duration & budget", icon: <Wallet className="h-5 w-5" /> },
  { label: "Your group", icon: <Users className="h-5 w-5" /> },
  { label: "Interests & food", icon: <Utensils className="h-5 w-5" /> },
];

export function WizardForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function toggle<K extends "regions" | "interests" | "dietary" | "optionals">(
    field: K,
    value: string
  ) {
    setData((d) => {
      const arr = d[field] as string[];
      return {
        ...d,
        [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  }

  function set<K extends keyof FormData>(field: K, value: FormData[K]) {
    setData((d) => ({ ...d, [field]: value }));
  }

  if (submitted) {
    return <ThankYou data={data} />;
  }

  return (
    <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
      <div>
        {/* Step indicator */}
        <div className="flex items-center gap-1.5 mb-8">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => i < step && setStep(i)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  i === step
                    ? "bg-terracotta-700 text-white"
                    : i < step
                    ? "bg-jade-100 text-jade-800 cursor-pointer hover:bg-jade-200"
                    : "bg-ink/5 text-ink/40 cursor-default"
                )}
              >
                {s.icon}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && (
                <span className="h-px w-5 bg-ink/15 shrink-0" />
              )}
            </div>
          ))}
        </div>

        {/* Step 0 — Regions */}
        {step === 0 && (
          <fieldset>
            <legend className="font-display text-2xl font-bold text-ink">
              Which part of Vietnam? <span className="text-ink/40 text-base font-normal ml-1">(pick one or more)</span>
            </legend>
            <p className="mt-1 text-sm text-ink/60">Not sure? Select all — we&apos;ll advise based on your days.</p>
            <div className="mt-6 grid gap-3">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => toggle("regions", r.label)}
                  className={cn(
                    "flex items-center gap-4 rounded-2xl border p-5 text-left transition",
                    data.regions.includes(r.label)
                      ? "border-terracotta-700 bg-terracotta-50 shadow-sm"
                      : "border-ink/10 bg-white hover:border-terracotta-300"
                  )}
                >
                  <span className="text-3xl">{r.icon}</span>
                  <div>
                    <p className="font-semibold text-ink">{r.label}</p>
                    <p className="text-sm text-ink/60">{r.sub}</p>
                  </div>
                  {data.regions.includes(r.label) && (
                    <CheckCircle className="ml-auto h-5 w-5 text-terracotta-700" />
                  )}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {/* Step 1 — Duration & budget */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <label className="font-display text-2xl font-bold text-ink">
                How many days?
              </label>
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => set("days", Math.max(3, data.days - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-lg font-bold hover:bg-cream"
                >
                  −
                </button>
                <span className="font-display text-4xl font-bold text-terracotta-700 w-16 text-center">
                  {data.days}
                </span>
                <button
                  type="button"
                  onClick={() => set("days", Math.min(21, data.days + 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-lg font-bold hover:bg-cream"
                >
                  +
                </button>
                <span className="text-sm text-ink/60">days (3 – 21)</span>
              </div>
            </div>

            <div>
              <p className="font-display text-2xl font-bold text-ink">Daily budget per person?</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {BUDGETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => set("budget", b.label)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      data.budget === b.label
                        ? "border-terracotta-700 bg-terracotta-50 shadow-sm"
                        : "border-ink/10 bg-white hover:border-terracotta-300"
                    )}
                  >
                    <span className="text-2xl">{b.icon}</span>
                    <p className="mt-2 font-semibold text-ink">{b.label}</p>
                    <p className="text-xs text-ink/60">{b.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-display text-2xl font-bold text-ink">Hotel category?</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {HOTEL_CATEGORIES.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => set("hotelCategory", h.label)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      data.hotelCategory === h.label
                        ? "border-jade-700 bg-jade-50 shadow-sm"
                        : "border-ink/10 bg-white hover:border-jade-300"
                    )}
                  >
                    <p className="font-semibold text-ink">{h.label}</p>
                    <p className="text-xs text-ink/60">{h.sub}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Group */}
        {step === 2 && (
          <div className="space-y-8">
            <div>
              <p className="font-display text-2xl font-bold text-ink">Who&apos;s travelling?</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {GROUP_TYPES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => set("groupType", g.label)}
                    className={cn(
                      "rounded-2xl border p-5 text-left transition",
                      data.groupType === g.label
                        ? "border-terracotta-700 bg-terracotta-50 shadow-sm"
                        : "border-ink/10 bg-white hover:border-terracotta-300"
                    )}
                  >
                    <span className="text-3xl">{g.icon}</span>
                    <p className="mt-2 font-semibold text-ink">{g.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-display text-2xl font-bold text-ink">
                Number of travellers?
              </label>
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => set("travelers", Math.max(1, data.travelers - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-lg font-bold hover:bg-cream"
                >
                  −
                </button>
                <span className="font-display text-4xl font-bold text-terracotta-700 w-16 text-center">
                  {data.travelers}
                </span>
                <button
                  type="button"
                  onClick={() => set("travelers", Math.min(20, data.travelers + 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-lg font-bold hover:bg-cream"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — Interests & food */}
        {step === 3 && (
          <div className="space-y-8">
            <div>
              <p className="font-display text-2xl font-bold text-ink">What do you love? <span className="text-base font-normal text-ink/40">(pick all that apply)</span></p>
              <div className="mt-4 flex flex-wrap gap-2">
                {INTERESTS.map((i) => (
                  <ToggleChip
                    key={i}
                    label={i}
                    checked={data.interests.includes(i)}
                    onChange={() => toggle("interests", i)}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="font-display text-xl font-bold text-ink">Dietary preferences?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DIETARY.map((d) => (
                  <ToggleChip
                    key={d}
                    label={d}
                    checked={data.dietary.includes(d)}
                    onChange={() => toggle("dietary", d)}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="font-display text-xl font-bold text-ink">Optional add-ons? <span className="text-sm font-normal text-ink/40">(we&apos;ll include in the quote)</span></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONALS.map((o) => (
                  <ToggleChip
                    key={o}
                    label={o}
                    checked={data.optionals.includes(o)}
                    onChange={() => toggle("optionals", o)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="btn-secondary"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          ) : (
            <span />
          )}

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="btn-primary"
              disabled={step === 0 && data.regions.length === 0}
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="btn-primary"
            >
              <Sparkles className="h-4 w-4" />
              See my personalised itinerary
            </button>
          )}
        </div>
      </div>

      <aside className="hidden md:block">
        <SummaryCard data={data} />
      </aside>
    </div>
  );
}

function ThankYou({ data }: { data: FormData }) {
  const topTour =
    data.regions.includes("North Vietnam")
      ? "classic-north-vietnam-7-days"
      : data.regions.includes("South Vietnam")
      ? "family-mekong-and-beaches-9-days"
      : "honeymoon-coast-10-days";

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 rounded-2xl bg-jade-50 p-6 ring-1 ring-jade-200">
        <Sparkles className="h-8 w-8 text-jade-700 shrink-0" />
        <div>
          <p className="font-display text-xl font-bold text-jade-900">Your itinerary is being crafted!</p>
          <p className="mt-1 text-sm text-jade-700">Our Hanoi team will review it and send you a personalised quote within 12 hours.</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/8">
        <h3 className="font-display text-lg font-bold text-ink">Based on your preferences:</h3>
        <ul className="mt-4 space-y-2 text-sm text-ink/75">
          <li>📍 <strong>Regions:</strong> {data.regions.join(", ") || "Flexible"}</li>
          <li>📅 <strong>Duration:</strong> {data.days} days</li>
          <li>💰 <strong>Budget:</strong> {data.budget || "To be confirmed"}</li>
          <li>🏨 <strong>Hotels:</strong> {data.hotelCategory || "Best value"} — all verified by our team</li>
          <li>👥 <strong>Group:</strong> {data.groupType || "Couple"} · {data.travelers} traveller{data.travelers > 1 ? "s" : ""}</li>
          {!!data.interests.length && <li>❤️ <strong>Interests:</strong> {data.interests.join(", ")}</li>}
          {!!data.dietary.filter((d) => d !== "No restrictions").length && (
            <li>🍽️ <strong>Dietary:</strong> {data.dietary.filter((d) => d !== "No restrictions").join(", ")}</li>
          )}
        </ul>
      </div>

      <div className="mt-8 space-y-3">
        <a
          href={`https://wa.me/${site.whatsapp}?text=Hi%20—%20I%20just%20filled%20in%20the%20itinerary%20builder%20for%20${data.days}%20days%20in%20${encodeURIComponent(data.regions.join(', '))}`}
          target="_blank"
          rel="noreferrer"
          className="btn-primary w-full justify-center"
        >
          Speed it up — WhatsApp the team now
        </a>
        <a href={`/tours/${topTour}`} className="btn-secondary w-full justify-center">
          Browse our closest ready-made tour
        </a>
      </div>
    </div>
  );
}
