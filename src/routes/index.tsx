import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/nuvoryn/Nav";
import { HeroSection } from "@/components/blocks/hero-section-6";
import { About } from "@/components/nuvoryn/About";
import { HowItWorks } from "@/components/nuvoryn/HowItWorks";
import { Features } from "@/components/nuvoryn/Features";
import { Pricing } from "@/components/nuvoryn/Pricing";
import { Testimonials } from "@/components/nuvoryn/Testimonials";
import { Contact } from "@/components/nuvoryn/Contact";
import { Footer } from "@/components/nuvoryn/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#051F20" }}>
      <Nav compact actionButton={{ label: "Nuvoryn OS", href: "/product" }} />
      <HeroSection />
      <About />
      <HowItWorks />
      <Features />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
