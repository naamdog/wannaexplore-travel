"use client";

import { useState } from "react";
import { Sparkles, Send, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  whatsapp: string;
  regions: string[];
  days: string;
  groupType: string;
  budget: string;
  message: string;
};

const REGIONS = ["North Vietnam", "Central Vietnam", "South Vietnam", "Not sure yet"];
const GROUP_TYPES = ["Solo", "Couple", "Family with kids", "Group", "Honeymoon"];
const BUDGETS = ["Budget ($50–80/day)", "Comfort ($80–150/day)", "Premium ($150–250/day)", "Luxury ($250+/day)"];

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    whatsapp: "",
    regions: [],
    days: "",
    groupType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function toggleRegion(r: string) {
    setForm((f) => ({
      ...f,
      regions: f.regions.includes(r) ? f.regions.filter((x) => x !== r) : [...f.regions, r],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production, wire to an email service (Resend, Formspree, etc.)
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
        <CheckCircle className="h-14 w-14 text-jade-700" />
        <h2 className="font-display text-2xl font-bold text-ink">We got it — thanks, {form.name.split(" ")[0]}!</h2>
        <p className="max-w-md text-base text-ink/70">
          Our Hanoi team will review your request and reply within 12 hours with a personalised
          itinerary, verified hotel suggestions, and a locked price.
        </p>
        <a
          href="/tours"
          className="btn-secondary mt-4"
        >
          Browse ready-made tours while you wait
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">Full name *</label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Your name"
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">Email address *</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@email.com"
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          />
        </div>
      </div>

      <div>
        <label htmlFor="whatsapp" className="block text-sm font-semibold text-ink mb-1.5">
          WhatsApp number <span className="font-normal text-ink/50">(optional — faster replies)</span>
        </label>
        <input
          id="whatsapp"
          type="tel"
          value={form.whatsapp}
          onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
          placeholder="+1 555 000 0000"
          className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
        />
      </div>

      <div>
        <p className="text-sm font-semibold text-ink mb-2">Regions of interest</p>
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => toggleRegion(r)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                form.regions.includes(r)
                  ? "border-terracotta-700 bg-terracotta-700 text-white"
                  : "border-ink/15 bg-white text-ink/70 hover:border-terracotta-400"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="days" className="block text-sm font-semibold text-ink mb-1.5">Number of days</label>
          <input
            id="days"
            type="number"
            min={1}
            max={30}
            value={form.days}
            onChange={(e) => setForm((f) => ({ ...f, days: e.target.value }))}
            placeholder="e.g. 10"
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          />
        </div>
        <div>
          <label htmlFor="groupType" className="block text-sm font-semibold text-ink mb-1.5">Group type</label>
          <select
            id="groupType"
            value={form.groupType}
            onChange={(e) => setForm((f) => ({ ...f, groupType: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          >
            <option value="">Select…</option>
            {GROUP_TYPES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-ink mb-1.5">Daily budget</label>
          <select
            id="budget"
            value={form.budget}
            onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200"
          >
            <option value="">Select…</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink mb-1.5">
          Anything else? <span className="font-normal text-ink/50">(dietary, interests, kids&apos; ages, specific places…)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Tell us what makes this trip special. The more detail you give, the better the itinerary we can build."
          className="w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-200 resize-none"
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center text-base">
        <Send className="h-4 w-4" />
        Send my enquiry — free, no commitment
      </button>

      <p className="text-xs text-center text-ink/50">
        We reply within 12 hours. Your details are never shared or sold.
        <span className="ml-1"><Sparkles className="inline h-3 w-3" /> AI-assisted · Human-reviewed</span>
      </p>
    </form>
  );
}
