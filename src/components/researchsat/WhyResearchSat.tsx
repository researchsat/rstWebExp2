import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2 } from "lucide-react";

export default function WhyResearchSat() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const differentiators = [
    {
      title: "End-to-End Ownership",
      desc: "We own the full stack — hardware, mission integration, execution, and data delivery. No fragmented vendor chains.",
    },
    {
      title: "Life-Science First Design",
      desc: "Our platform was designed by bioscientists, not aerospace engineers. Every system decision prioritizes your experimental integrity.",
    },
    {
      title: "Transparent Feasibility Process",
      desc: "We tell you when microgravity won't give you meaningful uplift. No overselling. Your trust is our long-term asset.",
    },
    {
      title: "IP-Protective Partnerships",
      desc: "Full NDA protection, IP assignment flexibility, and publication rights managed to your team's needs — not ours.",
    },
    {
      title: "Rapid Iteration Capability",
      desc: "Our Feasibility Sprint means you can go from concept to flight-ready payload design in weeks, not years.",
    },
    {
      title: "Academic to Commercial Bridge",
      desc: "We serve the full spectrum from PhD research to pharma pipeline — with appropriately structured commercialization paths.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0E1E30] relative" id="why">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <div
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                Why ResearchSat
              </span>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-100 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                Built by Scientists, for Scientists
              </h2>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                ResearchSat was founded with one conviction: the life sciences deserve 
                a credible, purpose-built partner for the commercial space era — 
                not a repurposed aerospace contractor or a speculative startup making 
                promises they can't deliver.
              </p>
            </div>
            <div
              className={`mt-5 transition-all duration-700 delay-[250ms] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                We operate with the precision of a CRO and the ambition of a deep-tech 
                company. Every engagement is designed to protect your research integrity, 
                generate publishable data, and lay the groundwork for commercially 
                viable in-space manufacturing.
              </p>
            </div>
          </div>

          {/* Right — Differentiators */}
          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {differentiators.map((item, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${300 + i * 80}ms` }}
              >
                <div className="bg-[#0B1628] border border-[#1E2A3A] rounded-sm p-5 h-full">
                  <div className="flex items-start gap-3 mb-2">
                    <CheckCircle2 size={16} className="text-[#3DDC84] mt-0.5 flex-shrink-0" />
                    <h3 className="font-space-grotesk text-white font-semibold text-sm">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-space-grotesk text-[#6A8099] text-xs leading-relaxed pl-7">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
