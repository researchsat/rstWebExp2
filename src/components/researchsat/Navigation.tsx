import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";

interface NavigationProps {
  onBookCall: () => void;
  onDownloadBrief: () => void;
}

export default function Navigation({ onBookCall, onDownloadBrief }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Platform", href: "#platform" },
    { label: "Applications", href: "#applications" },
    { label: "Feasibility Sprint", href: "#feasibility" },
    { label: "Programs", href: "#programs" },
    { label: "Company", href: "#company" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "scrolled-nav" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm bg-[#2ABFBF] flex items-center justify-center">
                <span className="font-jetbrains text-[#0B1628] text-xs font-bold">RS</span>
              </div>
              <span className="font-space-grotesk text-white font-semibold text-lg tracking-tight">
                ResearchSat
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="font-space-grotesk text-sm text-[#8CA0B8] hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={onDownloadBrief}
                className="font-space-grotesk text-sm text-[#2ABFBF] hover:text-white transition-colors duration-200 flex items-center gap-1.5"
              >
                <Download size={14} />
                Download Brief
              </button>
              <button
                onClick={onBookCall}
                className="font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-5 py-2.5 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 active:scale-[0.97]"
              >
                Book Feasibility Call
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-[#0B1628] border-l border-[#1E2A3A] flex flex-col transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-[#1E2A3A]">
            <span className="font-space-grotesk text-white font-semibold">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="text-[#8CA0B8]">
              <X size={20} />
            </button>
          </div>
          <div className="flex flex-col gap-1 p-4 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="font-space-grotesk text-[#8CA0B8] hover:text-white hover:bg-[#1E2A3A] text-left px-4 py-3 rounded-sm transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="p-6 border-t border-[#1E2A3A] flex flex-col gap-3">
            <button
              onClick={() => { onDownloadBrief(); setMobileOpen(false); }}
              className="font-space-grotesk text-sm text-[#2ABFBF] flex items-center gap-2 py-2"
            >
              <Download size={14} />
              Download Brief
            </button>
            <button
              onClick={() => { onBookCall(); setMobileOpen(false); }}
              className="font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-5 py-3 rounded-sm text-center hover:bg-[#22a8a8] transition-all duration-200"
            >
              Book Feasibility Call
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
