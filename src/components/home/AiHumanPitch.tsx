import { Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AiHumanPitch() {
  return (
    <section className="bg-white py-20">
      <div className="container-wide">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Why we built this</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Online reviews lied to me. I had two tired kids in a taxi and one wasted day in Hanoi.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/75">
              That morning the hotel told me they didn&apos;t have a room. Five-star photos, glowing
              reviews, refunded money — but my trip was already broken. <strong>That&apos;s the problem we
              solve.</strong> AI is brilliant at building a plan that matches you. But AI can&apos;t walk
              into a hotel room and check the hot water. So we do.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              We let AI do what AI is great at — pulling together a custom plan in seconds.
              Then our Vietnam team does what only humans can: <strong>turn the doorknob, run the
              shower, count the hangers in the bathroom</strong>, and decide whether you&apos;ll
              actually like staying there.
            </p>
            <Link href="/hotel-verification" className="btn-ghost mt-6 inline-flex">
              See how we check hotels <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Step
              icon={<Sparkles className="h-5 w-5" />}
              title="The AI part"
              body="You answer 6 quick questions. Our AI cross-matches your interests, days, budget, hotel category, group, and food needs against thousands of itinerary combinations. You get a draft in seconds."
              tint="bg-cream"
            />
            <Step
              icon={<ShieldCheck className="h-5 w-5" />}
              title="The human part"
              body="Our team in Hanoi reviews the plan. We swap any hotel we wouldn't book for our own kids. We have already inspected the rooms — on the floor you'll be sleeping on."
              tint="bg-jade-50"
            />
            <Step
              icon={<Sparkles className="h-5 w-5" />}
              title="Your trip — locked"
              body="One price, one human, one WhatsApp number. No surprise add-ons, no upsell. The itinerary you approve is the trip you take."
              tint="bg-terracotta-50"
            />
            <Step
              icon={<ShieldCheck className="h-5 w-5" />}
              title="If anything goes wrong"
              body="If a hotel falls below what we promised, we move you — at our cost — to a verified alternative. This is why we exist."
              tint="bg-cream"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  icon,
  title,
  body,
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  tint: string;
}) {
  return (
    <div className={`rounded-2xl ${tint} p-6 ring-1 ring-ink/5`}>
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm text-terracotta-700">
          {icon}
        </span>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink/75">{body}</p>
    </div>
  );
}
