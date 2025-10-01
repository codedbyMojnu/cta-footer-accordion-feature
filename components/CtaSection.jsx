// app/components/sections/CtaSection.jsx
export default function CtaSection() {
  return (
    <section className="py-[var(--space-section-y)] px-6">
      <div className="max-w-5xl mx-auto text-center text-white bg-[var(--color-primary)] rounded-[var(--radius-lg)] py-16 px-6 md:py-20">
        <h2 className="font-bold mb-4" style={{ fontSize: "var(--fs-h1)" }}>
          Get In Touch
        </h2>
        <p
          className="max-w-3xl mx-auto leading-relaxed opacity-90 mb-8"
          style={{ fontSize: "var(--fs-body)" }}
        >
          Contact us now to enquire our plumbing services, whether you have a
          commercial project that requires support, or a domestic plumbing task
          that needs the attention of a trusted professional.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-white text-[var(--color-primary)] font-semibold py-3 px-6 rounded-[var(--radius-md)] transition-transform hover:scale-105"
        >
          Book a Professional Plumber
          {/* Arrow Icon */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14.43 5.92999L20.5 12L14.43 18.07"
              stroke="currentColor"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.5 12H20.33"
              stroke="currentColor"
              strokeWidth="2"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
