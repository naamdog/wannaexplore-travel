import { site } from "@/data/site";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=Hi%20Wanna%20Explore%20—%20I'm%20planning%20a%20Vietnam%20trip%20and%20want%20a%20custom%20itinerary.`}
      target="_blank"
      rel="noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-30 items-center gap-2 rounded-full bg-jade-700 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-jade-600"
      aria-label="Chat with Wanna Explore on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span>Chat with a local expert</span>
    </a>
  );
}
