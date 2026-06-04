import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2 } from "lucide-react";

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const bullets = [
    "Protein crystals grown in microgravity achieve 10× greater purity — enabling better structure determination",
    "Cell cultures free from gravitational stress reveal drug responses impossible to observe on Earth",
    "Reduced sedimentation and convection expose true molecular behavior in biological systems",
    "Microgravity accelerates rare disease research by replicating conditions relevant to bone density, muscle atrophy, and aging",
    "Early-access microgravity data positions your team ahead of competitors still relying on Earth-bound models",
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="problem">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column */}
          <div>
            <div
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                Why Microgravity
              </span>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-100 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                Earth Gravity is Limiting Your Research
              </h2>
            </div>
            <div
              className={`mt-8 space-y-5 transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                Every life-science experiment conducted on Earth is influenced by gravitational forces 
                that mask true molecular behavior. Sedimentation, convection, and hydrostatic pressure 
                systematically distort results — particularly in crystallography, cell biology, and drug formulation.
              </p>
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                Pharmaceutical and biotech teams are beginning to recognize what space agencies have known 
                for decades: microgravity isn't a curiosity — it's a precision research tool that unlocks 
                outcomes Earth-based labs cannot achieve.
              </p>
            </div>
          </div>

          {/* Right Column — Bullets */}
          <div
            className={`transition-all duration-700 delay-300 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="bg-[#0E1E30] border border-[#1E2A3A] rounded-sm p-8 space-y-5">
              <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-6">
                Key Findings
              </p>
              {bullets.map((bullet, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <CheckCircle2
                    size={18}
                    className="text-[#3DDC84] mt-0.5 flex-shrink-0"
                  />
                  <p className="font-space-grotesk text-[#B8CCD8] text-base leading-relaxed">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
