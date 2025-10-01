// app/components/sections/FaqSection.jsx

import { faqData } from "@/data/faq-data";
import FaqAccordion from "./FaqAccordion";

export default function FaqSection() {
  return (
    <section className="py-[var(--space-section-y)] px-6">
      <div className="max-w-[920px] mx-auto">
        <h2
          className="text-center font-bold mb-16"
          style={{ fontSize: "var(--fs-h1)" }}
        >
          Frequently asked questions
        </h2>
        <FaqAccordion items={faqData} />
      </div>
    </section>
  );
}
