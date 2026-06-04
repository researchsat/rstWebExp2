import { useRef } from "react";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { useInView } from "../hooks/useInView";

interface HeroProps {
  onBookCall: () => void;
  onDownloadBrief: () => void;
}

export default function Hero({ onBookCall, onDownloadBrief }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const trustKeywords = [
    "Microgravity R&D",
    "Space Bioreactor",
    "Protein Crystallization",
    "Drug Discovery",
    "Cell Culture",
    "Orbital Manufacturing",
    "ISS-Compatible Payloads",
    "Feasibility Sprint",
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=85"
          alt="Space background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1628]/90 via-[#0B1628]/80 to-[#0B1628]" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className={`transition-all duration-700 delay-100 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
              Space Biotechnology · Microgravity R&D
            </span>
          </div>

          {/* Headline */}
          <div
            className={`mt-6 transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h1 className="font-fraunces text-5xl lg:text-7xl xl:text-[80px] text-white leading-[1.05] font-semibold">
              Accelerate Your Research{" "}
              <span className="italic text-[#2ABFBF]">Beyond Gravity</span>
            </h1>
          </div>

          {/* Subheadline */}
          <div
            className={`mt-8 transition-all duration-700 delay-300 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-space-grotesk text-xl lg:text-2xl text-[#B8CCD8] max-w-2xl leading-relaxed">
              ResearchSat provides life-science teams access to microgravity conditions — 
              unlocking protein behavior, crystallization, and cell growth impossible on Earth.
            </p>
          </div>

          {/* Supporting Line */}
          <div
            className={`mt-4 transition-all duration-700 delay-[350ms] ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-space-grotesk text-[#8CA0B8] text-base lg:text-lg">
              From feasibility to flight — a structured pathway for pharma, biotech, and academic partners.
            </p>
          </div>

          {/* CTAs */}
          <div
            className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[400ms] ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <button
              onClick={onBookCall}
              className="font-space-grotesk text-base bg-[#2ABFBF] text-[#0B1628] font-semibold px-8 py-4 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 active:scale-[0.97] flex items-center justify-center gap-2 group"
            >
              Book Feasibility Call
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onDownloadBrief}
              className="font-space-grotesk text-base border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-8 py-4 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Download size={16} />
              Download Technical Brief
            </button>
          </div>
        </div>

        {/* Trust Strip */}
        <div
          className={`mt-20 transition-all duration-1000 delay-[600ms] ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="border-t border-[#1E2A3A] pt-8">
            <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-5">
              Capabilities
            </p>
            <div className="flex flex-wrap gap-3">
              {trustKeywords.map((kw) => (
                <span
                  key={kw}
                  className="font-jetbrains text-xs text-[#8CA0B8] border border-[#1E2A3A] px-3 py-1.5 rounded-sm bg-[#0B1628]/60"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown size={20} className="text-[#4A6280]" />
      </div>
    </section>
  );
}
