import { AboutMetricsSection } from "@/components/AboutMetricsSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { HeroSection } from "@/components/HeroSection";
import { JourneySection } from "@/components/JourneySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SpecTicker } from "@/components/SpecTicker";
import { StackGridSection } from "@/components/StackGridSection";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <div className="min-h-screen text-[var(--text-primary)]">
      <TopNav />
      <main>
        <HeroSection />
        <SpecTicker />
        <RevealOnScroll>
          <AboutMetricsSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <JourneySection />
        </RevealOnScroll>
        <RevealOnScroll>
          <ProjectsSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <CapabilitiesSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <StackGridSection />
        </RevealOnScroll>
      </main>
      <ContactFooter />
    </div>
  );
}
