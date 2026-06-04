import { useRef } from "react";
import { useInView } from "../hooks/useInView";

export default function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const steps = [
    {
      num: "01",
      title: "Feasibility Assessment",
      desc: "We evaluate your research protocol against known microgravity parameters to determine viability, risk, and expected uplift.",
    },
    {
      num: "02",
      title: "Payload Design",
      desc: "Our engineers design a flight-ready payload tailored to your biological samples, timelines, and data requirements.",
    },
    {
      num: "03",
      title: "Mission Integration",
      desc: "Your payload is integrated into our Space Bioreactor aboard a commercial launch or ISS resupply mission.",
    },
    {
      num: "04",
      title: "In-Orbit Execution",
      desc: "Automated systems manage temperature, media exchange, and sample handling in microgravity during the mission window.",
    },
    {
      num: "05",
      title: "Data Delivery",
      desc: "Post-flight, you receive processed samples, telemetry data, and a full scientific report ready for publication or IP filing.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#0E1E30] relative" id="solution">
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
              What We Do
            </span>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
              A Full-Stack Microgravity Research Service
            </h2>
          </div>
          <div
            className={`mt-6 transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
              ResearchSat manages every layer of the microgravity research pipeline — from initial 
              feasibility through payload engineering, mission integration, in-orbit execution, 
              and final data delivery. You focus on the science; we handle the space.
            </p>
          </div>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-5 gap-0 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#2ABFBF]/30 to-transparent" />

          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`relative transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${200 + i * 120}ms` }}
            >
              <div className="p-6 group">
                {/* Step Number */}
                <div className="w-16 h-16 rounded-sm bg-[#0B1628] border border-[#2ABFBF]/30 flex items-center justify-center mb-6 group-hover:border-[#2ABFBF] transition-colors duration-300">
                  <span className="font-jetbrains text-[#2ABFBF] text-sm font-medium">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-space-grotesk text-white font-semibold text-base mb-3">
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
