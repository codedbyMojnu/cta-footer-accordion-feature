// app/page.js

import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/FooterSection";


export default function HomePage() {
  return (
    <main>
      <FaqSection />
      <CtaSection />
      <Footer />
    </main>
  );
}