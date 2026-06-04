import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { ArrowRight, Linkedin } from "lucide-react";

interface CompanyProps {
  onContact: () => void;
}

export default function CompanySection({ onContact }: CompanyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="company">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Image */}
          <div
            className={`transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative">
              <div className="rounded-sm overflow-hidden border border-[#1E2A3A]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80"
                  alt="ResearchSat founder"
                  className="w-full h-[500px] object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/60 via-transparent to-transparent" />
              </div>
              {/* Founder Tag */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-[#0B1628]/90 border border-[#1E2A3A] backdrop-blur-sm rounded-sm p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-space-grotesk text-white font-semibold text-base">
                        ResearchSat Founder
                      </p>
                      <p className="font-space-grotesk text-[#6A8099] text-sm mt-0.5">
                        Space Biotechnology Engineer · Adelaide, Australia
                      </p>
                    </div>
                    <button className="text-[#2ABFBF] hover:text-white transition-colors p-1">
                      <Linkedin size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Text */}
          <div>
            <div
              className={`transition-all duration-700 delay-100 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                Company & Founder
              </span>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                Deep Expertise at the Intersection of Space and Biology
              </h2>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-300 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                ResearchSat was founded with a clear thesis: commercial access to 
                microgravity is rapidly democratizing, but the biological research 
                community lacks a purpose-built partner to take full advantage of it.
              </p>
            </div>
            <div
              className={`mt-5 transition-all duration-700 delay-[350ms] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                With a background spanning bioprocess engineering, satellite systems, 
                and life-science research methodology, the founding team bridges two 
                worlds that rarely communicate — and translates that into structured, 
                commercially viable research partnerships.
              </p>
            </div>

            {/* Founder Quote */}
            <div
              className={`mt-8 bg-[#0E1E30] border-l-2 border-[#2ABFBF] pl-6 py-4 transition-all duration-700 delay-[400ms] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-fraunces italic text-[#B8CCD8] text-lg leading-relaxed">
                "We're not asking researchers to become space engineers. We're bringing 
                microgravity to their existing workflows — with the rigor they expect 
                from a world-class CRO."
              </p>
              <p className="font-space-grotesk text-[#4A6280] text-sm mt-3">
                — ResearchSat Founder
              </p>
            </div>

            <div
              className={`mt-8 transition-all duration-700 delay-[500ms] ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <button
                onClick={onContact}
                className="font-space-grotesk text-sm border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-6 py-3 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200 flex items-center gap-2 group"
              >
                Connect With the Founder
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
