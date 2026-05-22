import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Users, Calendar, Activity, Check, X, ArrowRight } from "lucide-react";
import { tours, getTourBySlug } from "@/data/tours";
import { buildMetadata, tourProductSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatPrice } from "@/lib/utils";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AiHumanBadge } from "@/components/shared/AiHumanBadge";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { CtaBand } from "@/components/home/CtaBand";

export async function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTourBySlug(slug);
  if (!t) return {};
  return buildMetadata({
    title: t.title,
    description: `${t.subtitle}. From ${formatPrice(t.priceFromUSD)} per person. ${t.days}-day private Vietnam tour with verified hotels.`,
    path: `/tours/${t.slug}`,
    image: t.image,
  });
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTourBySlug(slug);
  if (!t) notFound();

  return (
    <>
      <JsonLd id="tour-product" data={tourProductSchema(t)} />
      <JsonLd id="tour-faq" data={faqSchema(t.faqs)} />
      <JsonLd
        id="tour-breadcrumb"
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Tours", url: "/tours" },
          { name: t.title, url: `/tours/${t.slug}` },
        ])}
      />

      <section className="relative">
        <div className="relative aspect-[16/9] max-h-[60vh] w-full overflow-hidden">
          <Image src={t.image} alt={t.imageAlt} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        </div>
        <div className="container-wide -mt-24 relative text-white">
          <AiHumanBadge />
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            {t.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-white/90">{t.subtitle}</p>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="container-wide grid gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-3">
              <Fact icon={<Clock className="h-4 w-4" />} label={`${t.days} days`} />
              <Fact icon={<Users className="h-4 w-4" />} label={t.groupSize} />
              <Fact icon={<Calendar className="h-4 w-4" />} label={`Best: ${t.bestSeason}`} />
              <Fact icon={<Activity className="h-4 w-4" />} label={`${t.pace} pace`} />
            </div>

            <h2 className="mt-10 font-display text-2xl font-bold text-ink">Highlights</h2>
            <ul className="mt-4 grid gap-2 text-sm text-ink/80 sm:grid-cols-2">
              {t.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-jade-700" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl font-bold text-ink">Day-by-day</h2>
            <ol className="mt-4 space-y-5">
              {t.itinerary.map((d) => (
                <li key={d.day} className="rounded-2xl bg-cream p-5 ring-1 ring-ink/5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta-700">
                    Day {d.day}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{d.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">What&apos;s included</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {t.inclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-jade-700" /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-ink">What&apos;s not included</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {t.exclusions.map((i) => (
                    <li key={i} className="flex items-start gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-ink/40" /><span>{i}</span></li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="mt-12 font-display text-2xl font-bold text-ink">FAQ</h2>
            <div className="mt-4">
              <FAQAccordion items={t.faqs} />
            </div>
          </div>

          <aside className="md:sticky md:top-24 self-start">
            <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-ink/10">
              <p className="text-[11px] uppercase tracking-wider text-ink/50">From</p>
              <p className="font-display text-3xl font-bold text-ink">
                {formatPrice(t.priceFromUSD)}{" "}
                <span className="text-sm font-normal text-ink/60">/ person</span>
              </p>
              <p className="mt-1 text-xs text-ink/55">Private, customisable. Price locks at approval.</p>
              <div className="my-5 h-px bg-ink/10" />
              <Link href={`/contact?tour=${t.slug}`} className="btn-primary w-full">
                Get a free custom quote
              </Link>
              <Link
                href="/itinerary-builder"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-terracotta-700 hover:text-terracotta-900"
              >
                Or tweak it with AI <ArrowRight className="h-4 w-4" />
              </Link>
              <ul className="mt-6 space-y-2 text-xs text-ink/65">
                <li>✓ All hotels verified by our Hanoi team</li>
                <li>✓ 24/7 in-country WhatsApp support</li>
                <li>✓ 12-hour reply guaranteed</li>
                <li>✓ No deposit to plan</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <TrustStrip />
      <CtaBand />
    </>
  );
}

function Fact({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink/75">
      {icon}
      {label}
    </span>
  );
}
