import Image from "next/image";
import Link from "next/link";
import { Droplets, KeyRound, ShieldAlert, Shirt } from "lucide-react";

const checks = [
  { icon: <Droplets className="h-5 w-5" />, label: "Hot water tested & timed" },
  { icon: <KeyRound className="h-5 w-5" />, label: "Room number confirmed before you land" },
  { icon: <ShieldAlert className="h-5 w-5" />, label: "Safety hazards flagged & fixed" },
  { icon: <Shirt className="h-5 w-5" />, label: "Hangers, hooks, plug sockets — counted" },
];

export function HotelVerificationStrip() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream">
      <div className="absolute inset-0 -z-10 opacity-25">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink to-ink/70" />
      </div>

      <div className="container-wide grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow text-terracotta-300">The killer differentiator</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
            We don&apos;t trust photos. We don&apos;t trust reviews. We walk into the room.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/85">
            Every hotel we put you in has been physically inspected by our Vietnam team — this season,
            not last year. We open the bathroom door, run the shower for 90 seconds, check for hangers,
            and ask for rooms on multiple floors to make sure yours isn&apos;t the un-renovated one.
          </p>
          <Link
            href="/hotel-verification"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-terracotta-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-terracotta-800"
          >
            See the full hotel-verification process
          </Link>
        </div>

        <ul className="grid gap-3">
          {checks.map((c) => (
            <li
              key={c.label}
              className="flex items-center gap-4 rounded-xl bg-white/5 px-5 py-4 ring-1 ring-white/10 backdrop-blur"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-jade-700 text-white">
                {c.icon}
              </span>
              <span className="text-sm font-medium">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
