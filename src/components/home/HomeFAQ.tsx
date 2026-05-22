import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { homeFAQs } from "@/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

export function HomeFAQ() {
  return (
    <section className="bg-white py-20" id="faq">
      <div className="container-tight">
        <p className="eyebrow text-center">Questions, before the easy ones</p>
        <h2 className="mt-2 text-center font-display text-3xl font-bold text-ink sm:text-4xl">
          The bits travellers actually worry about.
        </h2>

        <div className="mt-10">
          <FAQAccordion items={homeFAQs} />
        </div>

        <JsonLd id="home-faq" data={faqSchema(homeFAQs)} />
      </div>
    </section>
  );
}
