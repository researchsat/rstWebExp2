import { useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function ApplicationsGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [expanded, setExpanded] = useState<number | null>(null);

  const applications = [
    {
      title: "Protein Crystallography",
      short: "Grow higher-quality protein crystals to resolve drug target structures with greater accuracy.",
      detail:
        "Microgravity eliminates convection currents and sedimentation, enabling slow, uniform crystal growth. Researchers routinely achieve crystals 10× larger and with fewer defects compared to Earth-grown samples — significantly improving X-ray diffraction resolution for structure-based drug design.",
      icon: "🔬",
      tag: "Structural Biology",
    },
    {
      title: "Cancer & Tumor Biology",
      short: "3D tumor spheroid models that more faithfully replicate in vivo conditions for oncology drug testing.",
      detail:
        "Without gravitational force disrupting cell self-assembly, tumor cells form true 3D spheroids that closely mimic avascular tumor microenvironments. These models dramatically improve the predictive accuracy of oncology drug screening compared to flat 2D cultures.",
      icon: "🧬",
      tag: "Oncology",
    },
    {
      title: "Drug Formulation & Delivery",
      short: "Develop next-generation nanoparticle and microsphere formulations with tighter size distributions.",
      detail:
        "Microgravity enables production of highly uniform drug delivery particles. Without sedimentation, nanoparticle synthesis yields narrower size distributions, improving bioavailability and controlled-release pharmacokinetics for oral, injectable, and inhaled dosage forms.",
      icon: "💊",
      tag: "Formulation",
    },
    {
      title: "Bone & Muscle Degeneration",
      short: "Model age-related or disease-driven tissue loss using microgravity-accelerated degeneration models.",
      detail:
        "Microgravity induces rapid bone density loss and muscle atrophy in tissue samples — effectively compressing years of degeneration into weeks. This accelerated model is invaluable for testing osteoporosis, sarcopenia, and neuromuscular disease interventions.",
      icon: "🦴",
      tag: "Degenerative Disease",
    },
    {
      title: "Stem Cell Research",
      short: "Enhance differentiation and proliferation efficiency in stem cell populations for regenerative medicine.",
      detail:
        "Gravitational cues influence stem cell lineage commitment. Removing these cues in microgravity reveals intrinsic differentiation programs and improves the scalability of iPSC and MSC expansion for cell therapy manufacturing pipelines.",
      icon: "🌱",
      tag: "Regenerative Medicine",
    },
    {
      title: "Microbial & Antibiotic Research",
      short: "Study pathogen behavior and antibiotic resistance mechanisms in simulated spaceflight conditions.",
      detail:
        "Bacteria in microgravity exhibit altered gene expression, biofilm formation, and virulence patterns — providing a unique window into antibiotic resistance mechanisms. This is directly relevant to hospital-acquired infection research and novel antimicrobial development.",
      icon: "🦠",
      tag: "Infectious Disease",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0E1E30] relative" id="applications">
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
              Applications
            </span>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
              Where Microgravity Changes the Result
            </h2>
          </div>
          <div
            className={`mt-5 transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
              From structural biology to infectious disease — microgravity delivers 
              measurable research advantages across the life-science spectrum.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map((app, i) => (
            <div
              key={i}
              className={`relative transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
            >
              <div
                className={`bg-[#0B1628] border rounded-sm p-6 cursor-pointer transition-all duration-300 ${
                  expanded === i
                    ? "border-[#2ABFBF] shadow-[0_8px_32px_rgba(42,191,191,0.12)] -translate-y-1"
                    : "border-[#1E2A3A] hover:border-[#2ABFBF]/50 hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(42,191,191,0.08)]"
                }`}
                onClick={() => setExpanded(expanded === i ? null : i)}
              >
                {/* Tag */}
                <div className="flex items-start justify-between mb-4">
                  <span className="font-jetbrains text-[10px] text-[#2ABFBF] border border-[#2ABFBF]/20 bg-[#2ABFBF]/5 px-2 py-1 rounded-sm">
                    {app.tag}
                  </span>
                  <span className="text-xl">{app.icon}</span>
                </div>

                <h3 className="font-space-grotesk text-white font-semibold text-base mb-3">
                  {app.title}
                </h3>
                <p className="font-space-grotesk text-[#6A8099] text-sm leading-relaxed">
                  {app.short}
                </p>

                {/* Expanded Detail */}
                {expanded === i && (
                  <div className="mt-4 pt-4 border-t border-[#1E2A3A]">
                    <p className="font-space-grotesk text-[#8CA0B8] text-sm leading-relaxed">
                      {app.detail}
                    </p>
                  </div>
                )}

                {/* Toggle */}
                <div className="mt-4 flex items-center gap-1 text-[#2ABFBF]">
                  <span className="font-space-grotesk text-xs">
                    {expanded === i ? "Less detail" : "Read more"}
                  </span>
                  {expanded === i ? (
                    <ChevronUp size={14} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
