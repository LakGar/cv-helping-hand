import { ContactSection } from "@/components/landing/contact-section";
import { Footer } from "@/components/landing/footer";
import { GallerySection } from "@/components/landing/gallery-section";
import { Hero } from "@/components/landing/hero";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { ImpactSection } from "@/components/landing/impact-section";
import { JoinCtaSection } from "@/components/landing/join-cta-section";
import { LocalSeoJsonLd } from "@/components/landing/local-seo-json-ld";
import { MissionSection } from "@/components/landing/mission-section";
import { Nav } from "@/components/landing/nav";

export default function Page() {
  return (
    <>
      <LocalSeoJsonLd />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--cv-blue)] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[var(--cv-off-white)]"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content" className="overflow-x-clip">
        <Hero />
        <MissionSection />
        <ImpactSection />
        <HowItWorksSection />
        <GallerySection />
        <JoinCtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
