import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Droplets, KeyRound, ShieldAlert, Shirt, UtensilsCrossed, ArrowRight } from "lucide-react";
import { hotelChecks } from "@/data/hotel-checks";
import { buildMetadata } from "@/lib/seo";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { CtaBand } from "@/components/home/CtaBand";
import { AiHumanBadge } from "@/components/shared/AiHumanBadge";

export const metadata = buildMetadata({
  title: "Hotel Verification — We Check Every Room Before You Arrive",
  description:
    "We walk into every hotel before you check in. We test the hot water, check rooms on multiple floors, flag safety hazards, and confirm your room number before you land. AI-curated, human-verified.",
  path: "/hotel-verification",
});

const iconMap: Record<string, React.ReactNode> = {
  shower: <Droplets className="h-6 w-6" />,
  floor: <ShieldCheck className="h-6 w-6" />,
  shield: <ShieldAlert className="h-6 w-6" />,
  hanger: <Shirt className="h-6 w-6" />,
  key: <KeyRound className="h-6 w-6" />,
  fork: <UtensilsCrossed className="h-6 w-6" />,
};

export default function HotelVerificationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0 -z-10 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80"
            alt="Hotel room interior"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        </div>

        <div className="container-wide py-20 md:py-28">
          <AiHumanBadge />
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            We walked into the room before you did. We checked everything.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
            Here is a guarantee that no booking platform will ever make you: before you arrive,
            a real member of our team walked into your hotel room, tested the hot water,
            opened the wardrobe, counted the plug sockets, and asked the front desk to fix
            anything that wasn&apos;t right.
          </p>
          <Link href="/itinerary-builder" className="mt-8 btn-primary inline-flex">
            Start planning — hotels already verified <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <TrustStrip />

      {/* The founder story */}
      <section className="bg-white py-16">
        <div className="container-tight">
          <p className="eyebrow">Why this exists</p>
          <blockquote className="mt-4 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
            &ldquo;The hotel didn&apos;t have our room. I had two tired kids, one wasted day in Hanoi,
            and a refund I couldn&apos;t use. That&apos;s the problem I built this to solve.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-sm font-medium text-ink/60">
            — The founder of Wanna Explore Travel, after a booking-platform failure in Hanoi
          </figcaption>

          <div className="mt-8 prose prose-slate max-w-none text-ink/80 text-base leading-relaxed">
            <p>
              Online reviews are written by people who may have received a free upgrade, a complimentary
              breakfast, or a personal favour from the front desk. The photos are taken by hotel
              photographers at the best possible angle, in the best-renovated wing. They don&apos;t
              show you the room on the second floor, in the old section, with hot water that takes
              two minutes to arrive.
            </p>
            <p className="mt-4">
              We have been burned enough times — and we have sent enough clients into bad rooms —
              that we built a process around it. We call it the hotel orientation. We show up,
              we ask for rooms on three different floors, and we walk into each one.
            </p>
            <p className="mt-4 font-semibold text-ink">
              This is not a quality-control checklist. It is a personal visit, and the results
              go directly into your itinerary.
            </p>
          </div>
        </div>
      </section>

      {/* The checks */}
      <section className="bg-cream py-16">
        <div className="container-wide">
          <p className="eyebrow text-center">Our hotel orientation</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-ink sm:text-4xl">
            What we check — in every hotel, every season.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hotelChecks.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-jade-100 text-jade-700">
                  {iconMap[c.icon]}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink leading-snug">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The process visual */}
      <section className="bg-white py-16">
        <div className="container-tight">
          <p className="eyebrow text-center">The process</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-ink sm:text-4xl">
            From AI draft to verified room — here&apos;s how it flows.
          </h2>

          <ol className="mt-10 space-y-6">
            {[
              {
                n: "1",
                title: "AI selects candidate hotels",
                body: "Based on your budget, hotel category, location, and group type, our system pulls the best-match options for each destination.",
              },
              {
                n: "2",
                title: "We narrow to verified-only",
                body: "We remove anything our team has not personally inspected in the last 3 months. This cuts a lot of options. Good.",
              },
              {
                n: "3",
                title: "We walk in and inspect",
                body: "For new properties — and for any hotel that had a complaint since our last visit — we send a team member for a physical check. We ask for multiple rooms across floors.",
              },
              {
                n: "4",
                title: "We document the negatives",
                body: "Not just the nice lobby and the good breakfast. We note what doesn&apos;t work, what&apos;s ageing, what you should know before you arrive. This goes into your private briefing.",
              },
              {
                n: "5",
                title: "We confirm your room before you land",
                body: "48 hours before arrival, we call the hotel and confirm: your booking, your room number, your preferences, and any notes from the inspection. If anything has changed, we move you — at our cost.",
              },
            ].map((s) => (
              <li key={s.n} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-terracotta-700 font-display text-lg font-bold text-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
