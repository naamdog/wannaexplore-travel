import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { ActivityTicker } from "@/components/home/ActivityTicker";
import { AiHumanPitch } from "@/components/home/AiHumanPitch";
import { RegionsGrid } from "@/components/home/RegionsGrid";
import { FeaturedTours } from "@/components/home/FeaturedTours";
import { HotelVerificationStrip } from "@/components/home/HotelVerificationStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { LogoStrip } from "@/components/home/LogoStrip";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { CtaBand } from "@/components/home/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Vietnam Tours, AI-curated & Human-verified",
  description:
    "Tailor-made Vietnam tours from Hanoi to Phu Quoc. AI builds your itinerary in seconds — our team in Hanoi inspects every hotel room before you arrive. 12-hour response, locked price, no fake reviews.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ActivityTicker />
      <AiHumanPitch />
      <RegionsGrid />
      <FeaturedTours />
      <HotelVerificationStrip />
      <Testimonials />
      <LogoStrip />
      <HomeFAQ />
      <CtaBand />
    </>
  );
}
