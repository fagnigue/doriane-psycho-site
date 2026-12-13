import { Hero } from "@/components/sections/hero";
import { Concerns } from "@/components/sections/concerns";
import { About } from "@/components/sections/about";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FaqSection } from "@/components/sections/faq-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Concerns />
        <About />
        <HowItWorks />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
