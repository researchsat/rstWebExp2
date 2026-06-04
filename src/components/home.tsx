import { useState, useRef } from "react";
import Navigation from "./researchsat/Navigation";
import Hero from "./researchsat/Hero";
import ProblemSection from "./researchsat/ProblemSection";
import SolutionSection from "./researchsat/SolutionSection";
import BioreactorSection from "./researchsat/BioreactorSection";
import ApplicationsGrid from "./researchsat/ApplicationsGrid";
import FeasibilitySection from "./researchsat/FeasibilitySection";
import ProgramsSection from "./researchsat/ProgramsSection";
import TimelineSection from "./researchsat/TimelineSection";
import WhyResearchSat from "./researchsat/WhyResearchSat";
import CompanySection from "./researchsat/CompanySection";
import CredibilitySection from "./researchsat/CredibilitySection";
import ContactForm from "./researchsat/ContactForm";
import FinalCTA from "./researchsat/FinalCTA";
import Footer from "./researchsat/Footer";
import DownloadModal from "./researchsat/DownloadModal";

function Home() {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [contactSegment, setContactSegment] = useState<string | undefined>();
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToContact = (segment?: string) => {
    if (segment) setContactSegment(segment);
    setTimeout(() => {
      const el = document.querySelector("#contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#0B1628]">
      <Navigation
        onBookCall={() => scrollToContact()}
        onDownloadBrief={() => setDownloadModalOpen(true)}
      />

      <main>
        <Hero
          onBookCall={() => scrollToContact()}
          onDownloadBrief={() => setDownloadModalOpen(true)}
        />
        <ProblemSection />
        <SolutionSection />
        <BioreactorSection onContact={() => scrollToContact()} />
        <ApplicationsGrid />
        <FeasibilitySection
          onBookCall={() => scrollToContact()}
          onContact={(seg) => scrollToContact(seg)}
        />
        <ProgramsSection />
        <TimelineSection />
        <WhyResearchSat />
        <CompanySection onContact={() => scrollToContact()} />
        <CredibilitySection onContact={() => scrollToContact()} />

        <div ref={contactRef}>
          <ContactForm prefillSegment={contactSegment} />
        </div>

        <FinalCTA onBookCall={() => scrollToContact()} />
      </main>

      <Footer />

      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}

export default Home;
