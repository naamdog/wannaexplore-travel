import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { Mail, Phone, MessageCircle, Clock, MapPin } from "lucide-react";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "Contact Us — Get Your Free Vietnam Itinerary Quote",
  description:
    "Contact Wanna Explore for a free custom Vietnam itinerary. We reply within 12 hours with a verified hotel list, a locked price, and a personalised day-by-day plan. No commitment to plan.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream py-14">
        <div className="container-wide max-w-3xl">
          <p className="eyebrow">Free · No commitment</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
            Tell us about your dream trip.
          </h1>
          <p className="mt-4 text-base text-ink/70 sm:text-lg">
            We&apos;ll reply within 12 hours with a personalised itinerary, verified hotel
            suggestions, and a locked price. No deposit, no obligation.
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="bg-white py-14">
        <div className="container-wide grid gap-12 md:grid-cols-[2fr_1fr]">
          <ContactForm />

          <aside className="space-y-6">
            <div className="rounded-2xl bg-cream p-6 ring-1 ring-ink/8">
              <h2 className="font-display text-xl font-bold text-ink">Other ways to reach us</h2>
              <ul className="mt-5 space-y-4 text-sm text-ink/75">
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-jade-700" />
                  <div>
                    <p className="font-semibold text-ink">WhatsApp (fastest)</p>
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-jade-700 underline-offset-2 hover:underline"
                    >
                      Chat now
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-700" />
                  <div>
                    <p className="font-semibold text-ink">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-terracotta-700 underline-offset-2 hover:underline"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-ink/50" />
                  <div>
                    <p className="font-semibold text-ink">Phone</p>
                    <p>{site.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink/50" />
                  <div>
                    <p className="font-semibold text-ink">Based in</p>
                    <p>{site.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-jade-700" />
                  <div>
                    <p className="font-semibold text-ink">Response time</p>
                    <p className="text-jade-700 font-medium">{site.responseTime}</p>
                    <p className="text-xs text-ink/55">(Vietnam time UTC+7)</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-jade-50 p-5 ring-1 ring-jade-200 text-sm text-jade-900">
              <p className="font-semibold">Prefer to plan with AI first?</p>
              <p className="mt-1 text-jade-700">
                Use our 3-minute itinerary builder — it asks all the same questions, then our
                team reviews it and replies here.
              </p>
              <a
                href="/itinerary-builder"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-jade-800 underline-offset-2 hover:underline"
              >
                Try the AI builder →
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
