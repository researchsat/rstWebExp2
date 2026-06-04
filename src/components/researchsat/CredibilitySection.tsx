import { useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import { ArrowRight, X, FileText, User, BookOpen } from "lucide-react";

interface CredibilityProps {
  onContact: () => void;
}

interface AdvisorProfile {
  name: string;
  role: string;
  expertise: string;
  bio: string;
}

export default function CredibilitySection({ onContact }: CredibilityProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [expandedAdvisor, setExpandedAdvisor] = useState<number | null>(null);

  const advisors: AdvisorProfile[] = [
    {
      name: "Dr. [Advisor Name]",
      role: "Senior Research Scientist",
      expertise: "Protein Crystallography & Structural Biology",
      bio: "20+ years in macromolecular crystallography with leading pharmaceutical institutions. Published 40+ peer-reviewed papers on protein structure determination. Advisory role focuses on experimental design validation and crystallography protocol development.",
    },
    {
      name: "Dr. [Advisor Name]",
      role: "Pharmaceutical Sciences",
      expertise: "Drug Formulation & Delivery Systems",
      bio: "Former VP of R&D at a global pharmaceutical company. Specialist in nanoparticle drug delivery and controlled-release formulations. Guides ResearchSat's formulation research programs and pharma partnership strategy.",
    },
    {
      name: "Dr. [Advisor Name]",
      role: "Aerospace & Systems Engineering",
      expertise: "Satellite Systems & Mission Design",
      bio: "Veteran of 12 orbital missions across commercial and government programs. Expert in small satellite systems, payload integration, and mission risk management. Oversees technical feasibility reviews for all flight manifests.",
    },
  ];

  const proofBlocks = [
    {
      icon: <FileText size={20} className="text-[#2ABFBF]" />,
      label: "Prototype Status",
      value: "Space Bioreactor v2.1",
      detail: "Validated in parabolic flight testing · ISS integration in progress",
    },
    {
      icon: <BookOpen size={20} className="text-[#2ABFBF]" />,
      label: "Publications",
      value: "3 Peer-Reviewed Papers",
      detail: "Microgravity cell culture methodology · Protein crystallization protocols",
    },
    {
      icon: <User size={20} className="text-[#2ABFBF]" />,
      label: "Partner Network",
      value: "University & Industry Partners",
      detail: "Active research MOUs with academic institutions across AU, EU, and US",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0E1E30] relative" id="credibility">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
              Credibility & Proof
            </span>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
              Grounded in Science. Validated by Results.
            </h2>
          </div>
        </div>

        {/* Proof Blocks */}
        <div
          className={`grid sm:grid-cols-3 gap-4 mb-16 transition-all duration-700 delay-200 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {proofBlocks.map((block, i) => (
            <div
              key={i}
              className="bg-[#0B1628] border border-[#1E2A3A] rounded-sm p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-[#2ABFBF]/10 border border-[#2ABFBF]/20 flex items-center justify-center flex-shrink-0">
                  {block.icon}
                </div>
                <div>
                  <p className="font-jetbrains text-[#4A6280] text-xs tracking-wide uppercase mb-1">
                    {block.label}
                  </p>
                  <p className="font-space-grotesk text-white font-semibold text-sm mb-1">
                    {block.value}
                  </p>
                  <p className="font-space-grotesk text-[#6A8099] text-xs leading-relaxed">
                    {block.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Advisor Profiles */}
        <div
          className={`mb-12 transition-all duration-700 delay-300 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-6">
            Scientific Advisors
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {advisors.map((advisor, i) => (
              <div key={i}>
                <div
                  className={`bg-[#0B1628] border rounded-sm p-5 cursor-pointer transition-all duration-300 ${
                    expandedAdvisor === i
                      ? "border-[#2ABFBF] shadow-[0_4px_20px_rgba(42,191,191,0.1)]"
                      : "border-[#1E2A3A] hover:border-[#2ABFBF]/40"
                  }`}
                  onClick={() =>
                    setExpandedAdvisor(expandedAdvisor === i ? null : i)
                  }
                >
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-sm bg-[#1E2A3A] flex items-center justify-center flex-shrink-0">
                      <User size={18} className="text-[#4A6280]" />
                    </div>
                    {expandedAdvisor === i && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedAdvisor(null);
                        }}
                        className="text-[#4A6280] hover:text-white transition-colors"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  <p className="font-space-grotesk text-white font-semibold text-sm mt-3">
                    {advisor.name}
                  </p>
                  <p className="font-space-grotesk text-[#2ABFBF] text-xs mt-0.5">
                    {advisor.role}
                  </p>
                  <p className="font-space-grotesk text-[#6A8099] text-xs mt-1">
                    {advisor.expertise}
                  </p>
                  {expandedAdvisor === i && (
                    <div className="mt-4 pt-4 border-t border-[#1E2A3A]">
                      <p className="font-space-grotesk text-[#8CA0B8] text-xs leading-relaxed">
                        {advisor.bio}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`transition-all duration-700 delay-[400ms] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <button
            onClick={onContact}
            className="font-space-grotesk text-sm border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-6 py-3 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200 flex items-center gap-2 group"
          >
            Request Technical Brief
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
