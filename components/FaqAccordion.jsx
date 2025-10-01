// app/components/FaqAccordion.jsx
"use client";
import { useState } from "react";

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {items.map((item, index) => (
        <div
          key={index}
          className="border-b"
          style={{ borderColor: "var(--color-border)" }}
        >
          <button
            onClick={() => handleToggle(index)}
            className="w-full flex justify-between items-start text-left py-6"
            aria-expanded={openIndex === index}
          >
            <h3
              className="text-lg md:text-xl font-semibold"
              style={{ color: "var(--color-heading)" }}
            >
              {item.question}
            </h3>
            <span
              className={`transform transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            >
              {/* Chevron Icon */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9201 8.9502L13.4001 15.4702C12.6301 16.2402 11.3701 16.2402 10.6001 15.4702L4.08008 8.9502"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? "max-h-96" : "max-h-0"
            }`}
          >
            <p className="pb-6 pr-8" style={{ fontSize: "var(--fs-body)" }}>
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
