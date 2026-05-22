import { buildMetadata } from "@/lib/seo";
import { WizardForm } from "@/components/itinerary/WizardForm";
import { TrustStrip } from "@/components/shared/TrustStrip";
import { AiHumanBadge } from "@/components/shared/AiHumanBadge";

export const metadata = buildMetadata({
  title: "Plan Your Vietnam Trip with AI — Free Itinerary Builder",
  description:
    "Answer 6 quick questions and get a tailored Vietnam itinerary in seconds. Free, no commitment. Our Hanoi team reviews it and replies within 12 hours with verified hotels and a locked price.",
  path: "/itinerary-builder",
});

export default function ItineraryBuilderPage() {
  return (
    <>
      <section className="bg-cream py-14">
        <div className="container-wide max-w-4xl">
          <AiHumanBadge />
          <h1 className="mt-4 font-display text-4xl font-bold text-ink sm:text-5xl">
            Build your Vietnam trip in 3 minutes.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-ink/70 sm:text-lg">
            Answer 4 short questions. Our AI matches you to the best itinerary, budget, and
            hotels — then a real human in Hanoi reviews it and walks into every hotel room
            before you arrive.
          </p>
          <p className="mt-2 text-sm text-jade-700 font-medium">
            Free · No commitment · 12-hour reply from our team
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="bg-white py-14">
        <div className="container-wide max-w-4xl">
          <WizardForm />
        </div>
      </section>
    </>
  );
}
