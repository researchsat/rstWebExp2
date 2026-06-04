import { useRef } from "react";
import { useInView } from "../hooks/useInView";
import { ArrowRight } from "lucide-react";

interface FinalCTAProps {
  onBookCall: () => void;
}

export default function FinalCTA({ onBookCall }: FinalCTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section className="py-20 bg-[#0E1E30] relative border-t border-[#1E2A3A]" id="final-cta">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2ABFBF]/[0.03] to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10" ref={ref}>
        <div
          className={`transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
            Ready to Begin
          </span>
        </div>
        <div
          className={`mt-6 transition-all duration-700 delay-100 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
            Your Research Deserves a Gravity-Free Environment
          </h2>
        </div>
        <div
          className={`mt-5 transition-all duration-700 delay-200 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed max-w-2xl mx-auto">
            Join the researchers and organizations already working with ResearchSat to 
            unlock discoveries that only microgravity makes possible.
          </p>
        </div>
        <div
          className={`mt-10 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-300 ${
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
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-space-grotesk text-base border border-[#2ABFBF]/40 text-[#2ABFBF] font-medium px-8 py-4 rounded-sm hover:border-[#2ABFBF] hover:bg-[#2ABFBF]/5 transition-all duration-200"
          >
            Send a Message
          </button>
        </div>
      </div>
    </section>
  );
}
