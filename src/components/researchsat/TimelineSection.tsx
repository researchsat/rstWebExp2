import { useRef } from "react";
import { useInView } from "../hooks/useInView";

export default function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const steps = [
    {
      num: "01",
      title: "Discovery Call",
      desc: "30-minute consultation with our science team. We learn about your research, timelines, and goals — no commitment required.",
    },
    {
      num: "02",
      title: "Feasibility Sprint",
      desc: "4-week structured assessment delivering a complete go/no-go package with protocol design, risk analysis, and cost model.",
    },
    {
      num: "03",
      title: "Payload Engineering",
      desc: "Custom payload design and build for your biological samples. Launch vehicle selection and flight window scheduling.",
    },
    {
      num: "04",
      title: "Mission & Execution",
      desc: "Your experiment flies. Our systems autonomously manage the protocol in microgravity with real-time data telemetry.",
    },
    {
      num: "05",
      title: "Data & Debrief",
      desc: "Samples returned, analyzed, and delivered alongside full scientific reporting — ready for publication or IP filing.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="how-it-works">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <div className="max-w-3xl mb-16 lg:mb-20">
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
              How It Works
            </span>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
              A Structured Pathway From Idea to Orbit
            </h2>
          </div>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connector */}
            <div className="absolute top-10 left-0 right-0 flex items-center px-16">
              <div className="flex-1 h-px bg-gradient-to-r from-[#2ABFBF]/40 via-[#2ABFBF]/20 to-[#2ABFBF]/40" />
            </div>
            <div className="grid grid-cols-5 gap-4 relative">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className={`transition-all duration-700 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${200 + i * 150}ms` }}
                >
                  <div className="flex flex-col items-center text-center px-2">
                    {/* Node */}
                    <div className="w-20 h-20 rounded-sm bg-[#0E1E30] border-2 border-[#2ABFBF]/40 flex items-center justify-center mb-6 relative z-10">
                      <span className="font-jetbrains text-[#2ABFBF] text-sm font-medium">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-space-grotesk text-white font-semibold text-sm mb-2">
                      {step.title}
                    </h3>
                    <p className="font-space-grotesk text-[#6A8099] text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`flex gap-6 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {/* Line + Node */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-sm bg-[#0E1E30] border border-[#2ABFBF]/40 flex items-center justify-center flex-shrink-0">
                  <span className="font-jetbrains text-[#2ABFBF] text-xs font-medium">
                    {step.num}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#1E2A3A] my-2" style={{ minHeight: "40px" }} />
                )}
              </div>
              {/* Content */}
              <div className="pb-8">
                <h3 className="font-space-grotesk text-white font-semibold text-base mb-2">
                  {step.title}
                </h3>
                <p className="font-space-grotesk text-[#6A8099] text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
