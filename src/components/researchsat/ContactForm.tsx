import { useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import { CheckCircle2, Send, ArrowRight } from "lucide-react";

interface ContactFormProps {
  prefillSegment?: string;
}

export default function ContactForm({ prefillSegment }: ContactFormProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    role: "",
    email: "",
    segment: prefillSegment || "",
    interest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const segmentOptions = [
    "Pharmaceutical Company",
    "Biotech / Life-Science Startup",
    "Academic / Research Institution",
    "Government / Defense Agency",
    "CRO / CDMO",
    "Other",
  ];

  const interestOptionsBySegment: Record<string, string[]> = {
    "Pharmaceutical Company": [
      "Drug Discovery & Target Identification",
      "Protein Crystallography",
      "Drug Formulation & Delivery",
      "Pre-Clinical Research",
      "In-Space Manufacturing Roadmap",
      "Technical Brief / Literature",
      "General Inquiry",
    ],
    "Biotech / Life-Science Startup": [
      "Feasibility Sprint",
      "Drug Discovery & Target Identification",
      "Protein Crystallography",
      "Drug Formulation & Delivery",
      "In-Space Manufacturing Roadmap",
      "Technical Brief / Literature",
      "General Inquiry",
    ],
    "Academic / Research Institution": [
      "Academic Research Program",
      "Co-Publication Partnership",
      "Grant Co-Application",
      "Protein Crystallography",
      "Cell Biology & Stem Cell Research",
      "Technical Brief / Literature",
      "General Inquiry",
    ],
    "Government / Defense Agency": [
      "Government Research Program",
      "Defense Health Applications",
      "Space Agency Partnership",
      "Technical Brief / Literature",
      "Feasibility Sprint",
      "General Inquiry",
    ],
  };

  const defaultInterests = [
    "Feasibility Sprint",
    "Drug Discovery & Target Identification",
    "Protein Crystallography",
    "Drug Formulation & Delivery",
    "Cell Biology & Stem Cell Research",
    "In-Space Manufacturing Roadmap",
    "Technical Brief / Literature",
    "General Inquiry",
  ];

  const getInterests = () => {
    return interestOptionsBySegment[formData.segment] || defaultInterests;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.organization.trim()) e.organization = "Organization is required";
    if (!formData.role.trim()) e.role = "Role is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      e.email = "Valid email is required";
    if (!formData.segment) e.segment = "Please select a segment";
    if (!formData.interest) e.interest = "Please select an area of interest";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      // Reset interest when segment changes
      if (name === "segment") updated.interest = "";
      return updated;
    });
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const inputClass = (field: string) =>
    `w-full bg-[#0B1628] border ${
      errors[field] ? "border-red-500/60" : "border-[#1E2A3A]"
    } text-white rounded-sm px-4 py-3 font-space-grotesk text-sm focus:outline-none focus:border-[#2ABFBF] transition-colors placeholder:text-[#3A5070]`;

  return (
    <section className="py-24 lg:py-32 bg-[#0B1628] relative" id="contact">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — Header */}
          <div>
            <div
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <span className="font-jetbrains text-[#2ABFBF] text-xs tracking-widest uppercase">
                Get In Touch
              </span>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-100 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="font-fraunces text-4xl lg:text-5xl text-white leading-tight font-semibold">
                Start Your Microgravity Research Journey
              </h2>
            </div>
            <div
              className={`mt-6 transition-all duration-700 delay-200 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-space-grotesk text-[#8CA0B8] text-lg leading-relaxed">
                Whether you're ready to scope a full mission or just exploring 
                feasibility — fill out the form and a member of our science team 
                will be in touch within 48 hours.
              </p>
            </div>

            {/* What to Expect */}
            <div
              className={`mt-10 space-y-4 transition-all duration-700 delay-300 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-4">
                What Happens Next
              </p>
              {[
                "Science team reviews your submission within 24 hours",
                "30-minute discovery call scheduled at your convenience",
                "We provide an initial feasibility read — no commitment needed",
                "You receive our full service and pricing overview",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-[#3DDC84] mt-0.5 flex-shrink-0" />
                  <p className="font-space-grotesk text-[#8CA0B8] text-sm leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {submitted ? (
              <div className="bg-[#0E1E30] border border-[#3DDC84]/30 rounded-sm p-10 flex flex-col items-center text-center h-full justify-center">
                <div className="w-16 h-16 rounded-full bg-[#3DDC84]/10 border border-[#3DDC84]/30 flex items-center justify-center mb-6">
                  <CheckCircle2 size={28} className="text-[#3DDC84]" />
                </div>
                <h3 className="font-fraunces text-2xl text-white font-semibold mb-3">
                  Message Received
                </h3>
                <p className="font-space-grotesk text-[#8CA0B8] text-base leading-relaxed max-w-sm">
                  Thank you, <span className="text-white">{formData.name}</span>. 
                  Our science team will review your submission and be in touch 
                  within 48 hours.
                </p>
                <div className="mt-8 bg-[#0B1628] border border-[#1E2A3A] rounded-sm px-6 py-3">
                  <p className="font-jetbrains text-[#2ABFBF] text-xs tracking-wide">
                    Reference: RS-{Date.now().toString(36).toUpperCase()}
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#0E1E30] border border-[#1E2A3A] rounded-sm p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Dr. Jane Smith"
                      className={inputClass("name")}
                    />
                    {errors.name && (
                      <p className="font-space-grotesk text-red-400 text-xs mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                      Organization *
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Pharma Corp / MIT"
                      className={inputClass("organization")}
                    />
                    {errors.organization && (
                      <p className="font-space-grotesk text-red-400 text-xs mt-1">
                        {errors.organization}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                      Role / Title *
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="Director of R&D"
                      className={inputClass("role")}
                    />
                    {errors.role && (
                      <p className="font-space-grotesk text-red-400 text-xs mt-1">
                        {errors.role}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="font-space-grotesk text-red-400 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                    Organization Type *
                  </label>
                  <select
                    name="segment"
                    value={formData.segment}
                    onChange={handleChange}
                    className={`${inputClass("segment")} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select your organization type
                    </option>
                    {segmentOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0E1E30]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.segment && (
                    <p className="font-space-grotesk text-red-400 text-xs mt-1">
                      {errors.segment}
                    </p>
                  )}
                </div>

                <div>
                  <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                    Area of Interest *
                  </label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className={`${inputClass("interest")} cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select area of interest
                    </option>
                    {getInterests().map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0E1E30]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <p className="font-space-grotesk text-red-400 text-xs mt-1">
                      {errors.interest}
                    </p>
                  )}
                </div>

                <div>
                  <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your research and what you'd like to explore in microgravity..."
                    className={`${inputClass("message")} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-6 py-4 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>

                <p className="font-space-grotesk text-[#3A5070] text-xs text-center">
                  Your information is protected. We never share client data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
