import Link from "next/link";
import { Sparkles, Mail } from "lucide-react";

export function MobileStickyCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-ink/10 bg-white/95 backdrop-blur shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-2 gap-2 p-3">
        <Link
          href="/itinerary-builder"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta-700 px-4 py-3 text-sm font-semibold text-white"
        >
          <Sparkles className="h-4 w-4" /> Plan with AI
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-3 text-sm font-semibold text-ink"
        >
          <Mail className="h-4 w-4" /> Free quote
        </Link>
      </div>
    </div>
  );
}
