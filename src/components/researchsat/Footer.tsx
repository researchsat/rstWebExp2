import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { label: "Platform", href: "#platform" },
    { label: "Applications", href: "#applications" },
    { label: "Feasibility Sprint", href: "#feasibility" },
    { label: "Programs", href: "#programs" },
    { label: "Company", href: "#company" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#060F1B] border-t border-[#1E2A3A] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-sm bg-[#2ABFBF] flex items-center justify-center">
                <span className="font-jetbrains text-[#0B1628] text-xs font-bold">RS</span>
              </div>
              <span className="font-space-grotesk text-white font-semibold text-lg">
                ResearchSat
              </span>
            </div>
            <p className="font-space-grotesk text-[#6A8099] text-sm leading-relaxed max-w-xs">
              ResearchSat provides life-science teams with access to microgravity research 
              conditions via proprietary Space Bioreactor technology — bridging Earth-based 
              biology and the commercial space economy.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-[#0E1E30] border border-[#1E2A3A] flex items-center justify-center text-[#4A6280] hover:text-[#2ABFBF] hover:border-[#2ABFBF]/30 transition-all duration-200"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-[#0E1E30] border border-[#1E2A3A] flex items-center justify-center text-[#4A6280] hover:text-[#2ABFBF] hover:border-[#2ABFBF]/30 transition-all duration-200"
              >
                <Twitter size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-[#0E1E30] border border-[#1E2A3A] flex items-center justify-center text-[#4A6280] hover:text-[#2ABFBF] hover:border-[#2ABFBF]/30 transition-all duration-200"
              >
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-space-grotesk text-sm text-[#6A8099] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className="font-jetbrains text-[#4A6280] text-xs tracking-widest uppercase mb-5">
              Contact
            </p>
            <div className="space-y-3">
              <p className="font-space-grotesk text-[#6A8099] text-sm">
                Adelaide, South Australia
              </p>
              <a
                href="mailto:hello@researchsat.space"
                className="font-space-grotesk text-sm text-[#2ABFBF] hover:text-white transition-colors"
              >
                hello@researchsat.space
              </a>
              <p className="font-space-grotesk text-[#3A5070] text-xs leading-relaxed mt-4">
                Space Life Sciences · Microgravity Research · CRO Services · 
                Protein Crystallography · Drug Discovery · Bioprocess Engineering
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1E2A3A] pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-space-grotesk text-[#3A5070] text-xs">
            © {new Date().getFullYear()} ResearchSat Pty Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-space-grotesk text-xs text-[#3A5070] hover:text-[#6A8099] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-space-grotesk text-xs text-[#3A5070] hover:text-[#6A8099] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="font-space-grotesk text-xs text-[#3A5070] hover:text-[#6A8099] transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
