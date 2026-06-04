import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface BioreactorProps {
  onContact: () => void;
}

export default function BioreactorSection({ onContact }: BioreactorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const capabilities = [
    { label: "Automated media exchange & sample management", live: true },
    { label: "Temperature-controlled incubation (±0.5°C)", live: true },
    { label: "Real-time telemetry & sensor data logging", live: true },
    { label: "Multi-chamber configuration for parallel experiments", live: true },
    { label: "ISS module & commercial launch vehicle compatible", live: true },
    { label: "In-orbit pharmaceutical synthesis (Roadmap)", live: false },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="platform">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <div>
            <div
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                Space Bioreactor Platform
              </span>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-100 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                Proprietary Hardware Built for Orbital Biology
              </h2>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                The ResearchSat Space Bioreactor is a modular, autonomous biological research 
                platform engineered for microgravity environments. Designed with CDMO-grade 
                precision, it supports a range of life-science workflows from protein 
                crystallization to long-duration cell culture experiments.
              </p>
            </div>

            {/* Capabilities */}
            <div
              className={`mt-8 space-y-3 transition-all duration-700 delay-300 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              {capabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    className={cap.live ? "text-[#3DDC84] mt-0.5 flex-shrink-0" : "text-[#4A6280] mt-0.5 flex-shrink-0"}
                  />
                  <div className="flex items-center gap-2 flex-1">
                    <span className={`font-space-grotesk text-sm ${cap.live ? "text-[#B8CCD8]" : "text-[#4A6280]"}`}>
                      {cap.label}
                    </span>
                    {!cap.live && (
                      <span className="font-jetbrains text-[10px] text-[#4A6280] border border-[#2A3A4A] px-2 py-0.5 rounded-sm">
                        Roadmap
                      </span>
                    )}
                    {cap.live && (
                      <span className="font-jetbrains text-[10px] text-[#3DDC84] border border-[#3DDC84]/30 bg-[#3DDC84]/5 px-2 py-0.5 rounded-sm">
                        Active
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-10 transition-all duration-700 delay-[400ms] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <button
                onClick={onContact}
                className="font-space-grotesk text-sm border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-6 py-3 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200 flex items-center gap-2 group"
              >
                Discuss Platform Fit
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right — Visual */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative rounded-sm overflow-hidden border border-[#1E2A3A]">
              <img
                src="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&q=80"
                alt="Space bioreactor hardware"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-[#0B1628]/80 border border-[#1E2A3A] backdrop-blur-sm rounded-sm p-4">
                  <p className="font-jetbrains text-[#2ABFBF] text-xs tracking-wide uppercase mb-2">
                    Platform Status
                  </p>
                  <p className="font-space-grotesk text-white text-sm font-medium">
                    Space Bioreactor v2.1 — Prototype Validated
                  </p>
                  <p className="font-space-grotesk text-[#6A8099] text-xs mt-1">
                    ISS integration testing in progress
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
