import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2, ArrowRight, Calendar } from "lucide-react";

interface FeasibilityProps {
  onBookCall: () => void;
  onContact: (segment?: string) => void;
}

export default function FeasibilitySection({ onBookCall, onContact }: FeasibilityProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const deliverables = [
    "Microgravity viability assessment for your specific research protocol",
    "Detailed experiment design document with parameters and controls",
    "Payload requirements specification and flight window analysis",
    "Risk register and mitigation strategy for mission variables",
    "Comparative analysis: Earth-bound vs. microgravity expected outcomes",
    "Preliminary data on known analogs from published literature",
    "IP landscape overview for your research area in microgravity",
    "Pricing, timeline, and partnership structure proposal",
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="feasibility">
      <div className="absolute inset-0 bg-grid opacity-20" />
      {/* Tinted Panel */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2ABFBF]/[0.04] to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="bg-[#0E1E30] border border-[#2ABFBF]/20 rounded-sm p-10 lg:p-16">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <div
                className={`transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                  Feasibility Sprint
                </span>
              </div>
              <div
                className={`mt-6 transition-all duration-700 delay-100 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                  Start With a Low-Risk, High-Clarity Sprint
                </h2>
              </div>
              <div
                className={`mt-6 transition-all duration-700 delay-200 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                  The Microgravity Feasibility Sprint is a structured 4-week engagement 
                  that gives your team everything needed to make an informed go/no-go 
                  decision on a full microgravity research mission — without committing 
                  to flight costs upfront.
                </p>
              </div>

              {/* Pricing Tier */}
              <div
                className={`mt-8 bg-[#0B1628] border border-[#1E2A3A] rounded-sm p-6 transition-all duration-700 delay-300 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-2">
                      Sprint Investment
                    </p>
                    <p className="font-fraunces text-3xl text-white font-semibold">
                      Fixed Fee
                    </p>
                    <p className="font-space-grotesk text-[#6A8099] text-sm mt-1">
                      Pricing disclosed on consultation — <br />
                      scales with research complexity
                    </p>
                  </div>
                  <div className="bg-[#3DDC84]/10 border border-[#3DDC84]/20 rounded-sm px-3 py-1.5">
                    <span className="font-jetbrains text-[#3DDC84] text-xs">
                      4 Weeks
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#1E2A3A] flex items-center gap-2">
                  <Calendar size={14} className="text-[#2ABFBF]" />
                  <span className="font-space-grotesk text-[#8CA0B8] text-sm">
                    Next sprint window: Q3 2025 — limited slots available
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div
                className={`mt-8 flex flex-col sm:flex-row gap-3 transition-all duration-700 delay-[400ms] ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <button
                  onClick={() => onContact("feasibility")}
                  className="font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-6 py-3.5 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 active:scale-[0.97] flex items-center justify-center gap-2 group"
                >
                  Request a Feasibility Sprint
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onBookCall}
                  className="font-space-grotesk text-sm border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-6 py-3.5 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200 text-center"
                >
                  Book Feasibility Call
                </button>
              </div>
            </div>

            {/* Right — Deliverables */}
            <div
              className={`transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-6">
                Sprint Deliverables
              </p>
              <div className="space-y-4">
                {deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="text-[#3DDC84] mt-0.5 flex-shrink-0"
                    />
                    <p className="font-space-grotesk text-[#B8CCD8] text-sm leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
