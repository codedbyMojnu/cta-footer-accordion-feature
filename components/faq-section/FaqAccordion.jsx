"use client";
import { useState } from "react";

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  function handleToggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div
      className="w-full mx-auto"
      style={{ maxWidth: "var(--container-max)" }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="border-b pb-6 md:pb-8 transition-all duration-300 ease-in-out hover:bg-[#F9FAFB] px-4 -mx-4"
          style={{
            borderColor: "var(--color-border)",
            borderRadius: "var(--radius-md)",
          }}
        >
          {/* Question Button */}
          <button
            onClick={() => handleToggle(index)}
            className="w-full flex justify-between items-start gap-6 py-5 md:py-6 focus:outline-none group"
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
          >
            <h3
              className="font-semibold pr-4 transition-colors duration-300 text-left"
              style={{ fontSize: "var(--fs-body)", color: "#0F172A" }}
            >
              {item.question}
            </h3>
            <span
              className="mt-1 shrink-0 inline-flex items-center justify-center bg-white text-[#0F172A] transition-transform duration-300 group-hover:border-[#A7B0BA]"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "9999px",
                border: "1px solid #CBD5E1",
              }}
            >
              <svg
                className={`w-4 h-4 md:w-5 md:h-5 transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </button>

          {/* Answer */}
          <div
            id={`faq-answer-${index}`}
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index
                ? "max-h-[480px] opacity-100 mt-0"
                : "max-h-0 opacity-0 mt-0"
            }`}
          >
            <div
              className={`pt-0 transition-all duration-300 ease-in-out ${
                openIndex === index ? "pb-6" : "pb-0"
              }`}
            >
              <p
                className="leading-[1.9]"
                style={{
                  color: "var(--color-text)",
                  fontSize: "var(--fs-body)",
                }}
              >
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
