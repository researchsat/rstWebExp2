import { useRef } from "react";
import { useInView } from "../hooks/useInView";

export default function ProgramsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const programs = [
    {
      title: "Pharma & Biotech Partners",
      tag: "Commercial",
      desc: "Full-service microgravity CRO engagements for drug discovery, formulation development, and pre-clinical research. NDA-protected data, IP assignment terms available.",
      color: "#2ABFBF",
    },
    {
      title: "Academic Research Program",
      tag: "Academic",
      desc: "Subsidized access for university and research institute partners. Co-publication arrangements, student researcher involvement, and grant co-application support.",
      color: "#3DDC84",
    },
    {
      title: "Government & Defense",
      tag: "Gov / Defense",
      desc: "Compliant research frameworks for defense health agencies, space agencies, and national research programs. Security clearance compatible workflows.",
      color: "#8CA0B8",
    },
    {
      title: "Startup Accelerator Track",
      tag: "Startup",
      desc: "Equity-lite partnerships for early-stage biotechs building microgravity into their core R&D thesis. Sprint pricing with milestone-based payment structures.",
      color: "#F59E0B",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0E1E30] relative" id="programs">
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
              Programs
            </span>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
              Research Pathways for Every Partner Type
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {programs.map((prog, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              <div className="h-full bg-[#0B1628] border border-[#1E2A3A] rounded-sm p-6 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-300">
                {/* Top accent line */}
                <div
                  className="h-0.5 w-12 rounded-full mb-6"
                  style={{ backgroundColor: prog.color }}
                />
                <span
                  className="font-jetbrains text-[10px] tracking-widest uppercase border px-2 py-1 rounded-sm"
                  style={{
                    color: prog.color,
                    borderColor: `${prog.color}30`,
                    backgroundColor: `${prog.color}08`,
                  }}
                >
                  {prog.tag}
                </span>
                <h3 className="font-space-grotesk text-white font-semibold text-base mt-4 mb-3">
                  {prog.title}
                </h3>
                <p className="font-space-grotesk text-[#6A8099] text-sm leading-relaxed">
                  {prog.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
