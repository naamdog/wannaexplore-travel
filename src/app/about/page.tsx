import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Heart, Globe, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata = buildMetadata({
  title: "About Wanna Explore — Vietnam-based, Human-monitored Travel",
  description:
    "We're a Vietnam-based travel agency that physically inspects every hotel before your arrival. Our founder built this after being told there was no room — with two kids in tow. Here's our story.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative aspect-[21/9] max-h-[50vh] w-full">
          <Image
            src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=2400&q=80"
            alt="Sunrise over Vietnam — Ha Long Bay"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        </div>
        <div className="container-wide relative -mt-24 text-white">
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            We didn&apos;t plan to build a travel agency.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg">
            We planned a trip. The hotel had no room. We had two kids. And one wasted day.
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section className="bg-white py-16">
        <div className="container-tight">
          <div className="prose prose-slate max-w-none text-base leading-loose text-ink/80">
            <p className="font-display text-2xl font-semibold text-ink not-prose">
              The night that changed everything.
            </p>
            <p className="mt-5">
              We had booked on one of the most famous platforms online. Five-star photos.
              Hundreds of glowing reviews. A price that felt like a good deal. We arrived in
              Hanoi after a long flight, two tired kids beside us, luggage in hand — and the
              hotel receptionist looked at us and said: <em>&ldquo;We don&apos;t have a room for you.
              We&apos;ll refund the money.&rdquo;</em>
            </p>
            <p className="mt-4">
              They did refund the money. But they couldn&apos;t give back the hours we spent
              walking around Hanoi with our kids, looking for another hotel. They couldn&apos;t
              give back the energy we had set aside for the first day of our trip.
            </p>
            <p className="mt-4">
              That moment — a small but completely unnecessary disaster — is the reason Wanna
              Explore exists. <strong>Not to run tours. To make sure something like that never
              happens to our travellers.</strong>
            </p>
            <p className="mt-4">
              When we book a hotel for a client, we show up. We ask for rooms on the first
              floor, the second floor, the third. We run the shower for 90 seconds.
              We open the wardrobe. We look for the hangers. We find the tile that could trip
              someone — and we ask the hotel to fix it before check-in. We have been told
              this is too thorough. We say: not thorough enough.
            </p>
            <p className="mt-4 font-semibold text-ink not-prose text-lg">
              This is what &ldquo;human-monitored&rdquo; actually means.
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Values */}
      <section className="bg-cream py-16">
        <div className="container-wide">
          <p className="eyebrow text-center">How we work</p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold text-ink sm:text-4xl">
            Three things we believe in.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <ShieldCheck className="h-6 w-6" />,
                title: "Honesty over positivity",
                body: "We highlight what's wrong as much as what's right. We look for the negative reviews because that's where the real information is. We apply the same standard to ourselves.",
              },
              {
                icon: <Heart className="h-6 w-6" />,
                title: "The human touch is not optional",
                body: "AI is brilliant at building plans. It cannot walk into a room. It cannot smell a pool problem or notice that the view is a car park, not the sea. We do that part.",
              },
              {
                icon: <Globe className="h-6 w-6" />,
                title: "Vietnam-based, not outsourced",
                body: "Our team lives and works in Vietnam. When something goes wrong on your trip — a protest, a weather event, a hotel issue — we call a person who can fix it in 20 minutes, not a call centre that needs 20 emails.",
              },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-terracotta-100 text-terracotta-700">
                  {v.icon}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA */}
      <section className="bg-white py-16">
        <div className="container-tight text-center">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Ready to plan a trip the right way?
          </h2>
          <p className="mt-4 text-base text-ink/70">
            Tell us what you want. We&apos;ll build the itinerary, verify the hotels, and give
            you a price locked in. Free to plan — no commitment until you approve.
          </p>
          <Link href="/itinerary-builder" className="btn-primary mt-6 inline-flex">
            Plan my trip with AI <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
