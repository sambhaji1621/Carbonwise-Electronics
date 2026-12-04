import {
  Leaf,
  Info,
  Pickaxe,
  FlaskConical,
  Lock,
  Smartphone,
  Wallet,
  CheckCircle,
} from "lucide-react";
import BotanicalAccent from "../components/BotanicalAccent";

export default function HowItWorks() {
  return (
    <div className="space-y-12 pb-16">
      {/* Breadcrumb & Centered Header */}
      <div className="text-center space-y-3 pt-2 max-w-3xl mx-auto">
        <p className="text-xs uppercase tracking-widest text-[#4A6356] font-semibold">
          How it works / Platform ecosystem
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#17211C] tracking-tight leading-tight">
          The Circular Electronics Economy.
        </h1>
        <p className="text-[#5C6660] text-sm sm:text-base leading-relaxed">
          Carbonwise combines AI forensics with secure escrow to make buying, selling, and
          recycling used tech safer for you, and better for the planet.
        </p>
      </div>

      {/* 3-Column Core Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 01: AI Verification */}
        <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 relative overflow-hidden shadow-[0_4px_20px_-4px_rgba(20,58,43,0.04)] flex flex-col justify-between">
          <BotanicalAccent variant="light" position="top-right" />
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center">
              <Smartphone size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#17211C] mb-2">
                01. AI Verification
              </h3>
              <p className="text-xs text-[#5C6660] leading-relaxed">
                Every listing is instantly audited by our AI pipeline to detect
                stock photos, unrealistic prices, and category mismatches before
                going live.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E2D8] bg-white/70 rounded-xl p-3 border border-[#E6E2D8] text-[11px] space-y-1 font-medium text-[#237A4B] relative z-10">
            <div className="flex items-center justify-between">
              <span>AI Inspect: Valid</span>
              <CheckCircle size={13} />
            </div>
            <div className="flex items-center justify-between">
              <span>Screen Condition: Authentic</span>
              <CheckCircle size={13} />
            </div>
            <div className="flex items-center justify-between">
              <span>No scam risk</span>
              <CheckCircle size={13} />
            </div>
          </div>
        </div>

        {/* Card 02: Escrow Protection */}
        <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 relative overflow-hidden shadow-[0_4px_20px_-4px_rgba(20,58,43,0.04)] flex flex-col justify-between">
          <BotanicalAccent variant="light" position="top-right" />
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center">
              <Lock size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#17211C] mb-2">
                02. Escrow Protection
              </h3>
              <p className="text-xs text-[#5C6660] leading-relaxed">
                Buyers pay into a secure vault. Funds are only released to the
                seller after the buyer physically inspects the device and scans
                the QR code.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E2D8] bg-white/70 rounded-xl p-3 border border-[#E6E2D8] relative z-10">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#5C6660] mb-2">
              <span>Payment Held</span>
              <span>Meetup</span>
              <span>QR Handover</span>
              <span>Released</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-[#143A2B]"></div>
              <div className="h-[2px] flex-grow bg-[#143A2B]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#143A2B]"></div>
              <div className="h-[2px] flex-grow bg-[#143A2B]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-[#143A2B]"></div>
              <div className="h-[2px] flex-grow bg-[#D8E4DC]"></div>
              <div className="w-2.5 h-2.5 rounded-full border border-[#D8E4DC] bg-white"></div>
            </div>
          </div>
        </div>

        {/* Card 03: Carbon Credits */}
        <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-6 relative overflow-hidden shadow-[0_4px_20px_-4px_rgba(20,58,43,0.04)] flex flex-col justify-between">
          <BotanicalAccent variant="light" position="top-right" />
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center">
              <Wallet size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#17211C] mb-2">
                03. Carbon Credits
              </h3>
              <p className="text-xs text-[#5C6660] leading-relaxed">
                Dead electronics are routed to certified CPCB recyclers. For every
                kg recovered, users are awarded Carbon Credits in their digital
                wallet.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E2D8] bg-white/70 rounded-xl p-3 border border-[#E6E2D8] flex items-center justify-between relative z-10">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-full bg-[#E8F0EB] text-[#237A4B] flex items-center justify-center">
                <Leaf size={14} />
              </div>
              <span className="font-bold text-xs text-[#143A2B]">+105 kg CO2e</span>
            </div>
            <span className="text-[10px] font-semibold text-[#5C6660] bg-[#EAE6DC] px-2 py-0.5 rounded-full">
              Level 4 Eco Champion
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Section: E-Waste & Reuse Awareness */}
      <div className="space-y-4 pt-4">
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#17211C]">
            E-Waste & Reuse Awareness
          </h3>
          <p className="text-xs text-[#5C6660]">
            In-depth environmental impact cards
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Deep Forest Green Awareness Card */}
          <div className="lg:col-span-7 bg-[#143A2B] text-[#FCFBF8] rounded-2xl p-6 sm:p-7 relative overflow-hidden shadow-[0_8px_25px_rgba(20,58,43,0.14)] flex flex-col justify-center space-y-3">
            <BotanicalAccent variant="dark" position="bottom-right" />
            <div className="flex items-center gap-2 text-[#A3C4B2] text-xs font-semibold uppercase tracking-wider relative z-10">
              <Leaf size={14} /> The Impact of Choosing Reuse
            </div>
            <h4 className="font-serif text-xl font-bold text-[#FCFBF8] leading-snug relative z-10">
              80% of a gadget's carbon footprint happens during mining & manufacturing.
            </h4>
            <p className="text-xs sm:text-sm text-[#D8E4DC] leading-relaxed max-w-xl relative z-10">
              Buying second life keeps existing components in circulation and prevents
              intensive raw mineral extraction across global supply chains.
            </p>
          </div>

          {/* 2 Compact Stat Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-5 flex items-center gap-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center shrink-0">
                <Pickaxe size={20} />
              </div>
              <div>
                <p className="text-xs text-[#5C6660] font-medium">Mining Avoided:</p>
                <p className="font-bold text-base text-[#17211C]">~85 kg CO2e per laptop</p>
              </div>
            </div>

            <div className="bg-[#FCFBF8] rounded-2xl border border-[#E6E2D8] p-5 flex items-center gap-4 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#E8F0EB] text-[#143A2B] flex items-center justify-center shrink-0">
                <FlaskConical size={20} />
              </div>
              <div>
                <p className="text-xs text-[#5C6660] font-medium">Toxic Materials Diverted:</p>
                <p className="font-bold text-base text-[#17211C]">Lead, Mercury & Cadmium</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Approximate Disclaimer Note */}
      <div className="bg-[#FCFBF8] border border-[#E6E2D8] rounded-xl p-4 flex items-start gap-3 max-w-3xl mx-auto shadow-xs">
        <Info size={18} className="text-[#237A4B] shrink-0 mt-0.5" />
        <p className="text-xs text-[#5C6660] leading-relaxed">
          <strong>Note on Carbon Calculations:</strong> All carbon footprint numbers, avoided emissions (kg CO2e), and green credit calculations shown across this platform are approximate estimates derived from standardized lifecycle assessment (LCA) benchmarks and average device manufacturing data, not exact laboratory measurements.
        </p>
      </div>
    </div>
  );
}
