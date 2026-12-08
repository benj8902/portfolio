import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { FrontDeskSection } from "@/components/frontdesk-section";
import { SaucedemoSection } from "@/components/saucedemo-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { AboutSection } from "@/components/about-section";
import { WorkWithMeSection } from "@/components/work-with-me-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { TraceConnector } from "@/components/ui/section";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <TraceConnector />
        <FrontDeskSection />
        <TraceConnector />
        <SaucedemoSection />
        <TraceConnector />
        <ExperienceSection />
        <TraceConnector />
        <SkillsSection />
        <TraceConnector />
        <AboutSection />
        <TraceConnector />
        <WorkWithMeSection />
        <TraceConnector />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
