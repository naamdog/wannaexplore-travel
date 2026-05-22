import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">
            Wanna<span className="text-terracotta-300">Explore</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70">
            {site.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-jade-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-jade-600"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" /> {site.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link href="/tours" className="hover:text-cream">All tours</Link></li>
            <li><Link href="/itinerary-builder" className="hover:text-cream">Plan with AI</Link></li>
            <li><Link href="/hotel-verification" className="hover:text-cream">Hotel verification</Link></li>
            <li><Link href="/about" className="hover:text-cream">About us</Link></li>
            <li><Link href="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold">Reach the team</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/70">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {site.location}</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" /> {site.phone}</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /> {site.email}</li>
          </ul>

          <div className="mt-6 flex gap-3">
            {Object.entries(site.social).map(([k, href]) => (
              <a
                key={k}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-cream/80 capitalize hover:bg-white/10"
              >
                {k}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/60 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>AI-generated. Human-monitored. Vietnam-based.</p>
        </div>
      </div>
    </footer>
  );
}
