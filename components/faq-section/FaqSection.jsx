import { faqData } from "@/data/faq-data";
import FaqAccordion from "./FaqAccordion";

export default function FaqSection() {
  return (
    <section className="w-full bg-white px-[var(--container-gutter)] py-[var(--space-section-y)]">
      <div className="mx-auto" style={{ maxWidth: "var(--container-max)" }}>
        <div className="text-center mb-10 md:mb-12">
          <p
            className="text-[12px] md:text-[13px] tracking-[var(--ls-eyebrow)] uppercase"
            style={{ color: "var(--color-muted)" }}
          >
            Support
          </p>
          <h2
            className="leading-[1.15] font-bold"
            style={{ fontSize: "var(--fs-h2)", color: "var(--color-heading)" }}
          >
            Frequently asked questions
          </h2>
        </div>
        <FaqAccordion items={faqData} />
      </div>
    </section>
  );
}
