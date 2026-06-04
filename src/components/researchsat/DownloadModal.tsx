import { useState } from "react";
import { X, Download, CheckCircle2 } from "lucide-react";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-[#0E1E30] border border-[#1E2A3A] rounded-sm w-full max-w-md p-8 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#4A6280] hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <div className="w-14 h-14 rounded-full bg-[#3DDC84]/10 border border-[#3DDC84]/30 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={24} className="text-[#3DDC84]" />
            </div>
            <h3 className="font-fraunces text-2xl text-white font-semibold mb-3">
              Your Brief is Ready
            </h3>
            <p className="font-space-grotesk text-[#8CA0B8] text-sm leading-relaxed mb-6">
              We've sent the ResearchSat Technical Brief to <span className="text-white">{email}</span>. 
              Check your inbox (and spam folder) in the next few minutes.
            </p>
            <button
              onClick={onClose}
              className="font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-6 py-3 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 flex items-center gap-2 mx-auto"
            >
              <Download size={14} />
              Continue to Website
            </button>
          </div>
        ) : (
          <>
            <div className="w-10 h-10 rounded-sm bg-[#2ABFBF]/10 border border-[#2ABFBF]/20 flex items-center justify-center mb-5">
              <Download size={18} className="text-[#2ABFBF]" />
            </div>
            <h3 className="font-fraunces text-2xl text-white font-semibold mb-2">
              Download Technical Brief
            </h3>
            <p className="font-space-grotesk text-[#8CA0B8] text-sm leading-relaxed mb-6">
              Get our 12-page technical brief covering microgravity research methodology, 
              the Space Bioreactor platform, and typical experimental outcomes.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Jane Smith"
                  className="w-full bg-[#0B1628] border border-[#1E2A3A] text-white rounded-sm px-4 py-3 font-space-grotesk text-sm focus:outline-none focus:border-[#2ABFBF] transition-colors placeholder:text-[#3A5070]"
                />
              </div>
              <div>
                <label className="font-space-grotesk text-[#8CA0B8] text-xs mb-2 block">
                  Work Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  placeholder="jane@company.com"
                  className={`w-full bg-[#0B1628] border ${error ? "border-red-500/60" : "border-[#1E2A3A]"} text-white rounded-sm px-4 py-3 font-space-grotesk text-sm focus:outline-none focus:border-[#2ABFBF] transition-colors placeholder:text-[#3A5070]`}
                />
                {error && (
                  <p className="font-space-grotesk text-red-400 text-xs mt-1">{error}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full font-space-grotesk text-sm bg-[#2ABFBF] text-[#0B1628] font-semibold px-6 py-3.5 rounded-sm hover:bg-[#22a8a8] transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <Download size={14} />
                Send Me the Brief
              </button>
            </form>

            <p className="font-space-grotesk text-[#3A5070] text-xs text-center mt-4">
              No spam. Unsubscribe anytime. We protect your data.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
