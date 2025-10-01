const GetInTouch = () => {
  return (
    <section className="w-full bg-white px-[var(--container-gutter)] py-[calc(var(--space-section-y)_-_24px)]">
      <div className="mx-auto" style={{ maxWidth: "var(--container-max)" }}>
        <div
          className="text-white text-center flex flex-col items-center justify-center px-6 md:px-12"
          style={{
            backgroundColor: "var(--color-primary)",
            borderRadius: "var(--radius-lg)",
            paddingTop: "64px",
            paddingBottom: "80px",
          }}
        >
          <h2
            className="leading-[1.15] font-bold mb-4"
            style={{ fontSize: "var(--fs-h2)" }}
          >
            Get in touch
          </h2>
          <p
            className="max-w-[780px] leading-[1.9] opacity-95 mb-8 md:mb-10"
            style={{ fontSize: "var(--fs-body)" }}
          >
            Contact us now to enquire our plumbing services, whether you have a
            commercial project that requires support, or a domestic plumbing
            task that needs the attention of a trusted professional.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 font-semibold shadow-sm hover:shadow transition-shadow duration-300"
            style={{
              backgroundColor: "#ffffff",
              color: "var(--color-primary)",
              padding: "14px 20px",
              borderRadius: "12px",
            }}
          >
            Book a professional plumber
            <span className="inline-flex">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M14.43 5.92999L20.5 12L14.43 18.07"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.5 12H20.33"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
