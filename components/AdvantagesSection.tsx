"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ShieldCheck, X } from "lucide-react";

interface AdvantageCard {
  num: string;
  title: string;
  description: string;
  detailedText: string;
}

export default function AdvantagesSection() {
  const [selectedAdvantage, setSelectedAdvantage] = useState<AdvantageCard | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const advantages: AdvantageCard[] = [
    {
      num: "01.",
      title: "Versatility",
      description: "We have a master for every household problem",
      detailedText: "Cretonix operates with standard engineering divisions. From custom structural foundations to heavy-duty master layouts, we scale resources to encompass commercial, industrial, and high-efficiency home setups smoothly."
    },
    {
      num: "02.",
      title: "Goodwill",
      description: "Even if you are less into design and more into content",
      detailedText: "Our legacy is built on honest relationships and extreme safety accountability. We back every project structural beam with complete client alignment dashboards, ensuring zero friction in communications."
    },
    {
      num: "03.",
      title: "Professionalism",
      description: "You made all the required mock ups for layout",
      detailedText: "We utilize laser-guided telemetry, full-scale ASTM testing cycles, and automated diagnostic welding feedback systems on-site. Our master builders deliver flawless structural executions every single phase."
    },
    {
      num: "04.",
      title: "Loyalty",
      description: "Management system, got a license for it or adapted",
      detailedText: "Every returning developer is integrated with personalized architectural support squads and continuous SLA-level lifetime warranties. Standard pricing structures shield clients against unexpected operational costs."
    }
  ];

  return (
    <section id="advantages" className="py-20 md:py-24 bg-white border-b border-zinc-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Sub-text and Interactive Button */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8 lg:sticky lg:top-24">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-zinc-500 block">
                Our advantages
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-[2.6rem] font-bold text-black tracking-tight leading-[1.1] font-display text-display">
                Why do people <br />
                trust our company?
              </h2>
            </div>

            <p className="text-sm md:text-[14.5px] text-zinc-500 font-medium leading-relaxed max-w-md">
              We will be happy to take on the implementation of a project of any complexity.
              We guarantee the high-grade quality of our work and carry years of structural experience in the fields of heavy engineering & architectural master plans.
            </p>

            {/* Accent Button matching the image block */}
            <div>
              <button
                onClick={() => setSelectedAdvantage(advantages[0])}
                className="group flex items-center justify-center gap-3 bg-black hover:bg-zinc-800 text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-widest px-8 py-4.5 rounded shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                View More Details
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: 2x2 Grid of visual cards with top-left corner bracket styling */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {advantages.map((adv, idx) => {
              const isHovered = hoveredIndex === idx;
              return (
                <div
                  key={adv.num}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setSelectedAdvantage(adv)}
                  className="relative bg-[#FAFAFA] border border-zinc-200/60 p-6 md:p-8 rounded-xl transition-all duration-300 shadow-[0_2px_4px_rgba(0,0,0,0.01)] hover:shadow-lg hover:border-black cursor-pointer group flex flex-col justify-between"
                  style={{ minHeight: "220px" }}
                >
                  {/* Top-left golden/yellow corner bracket matching the image */}
                  <div className="absolute top-0 left-0 w-6 h-6">
                    <div className="absolute top-0 left-0 w-[4px] h-[18px] bg-[#eab308] transition-transform group-hover:scale-y-110 origin-top" />
                    <div className="absolute top-0 left-0 h-[4px] w-[18px] bg-[#eab308] transition-transform group-hover:scale-x-110 origin-left" />
                  </div>

                  {/* Golden Numeric indicator matching the image */}
                  <div className="text-2xl font-black text-[#eab308] tracking-wider mb-4 font-display">
                    {adv.num}
                  </div>

                  {/* Title and Short Description */}
                  <div className="space-y-2 mt-2">
                    <h4 className="text-base font-bold text-[#111111] tracking-tight group-hover:text-[#ca8a04] transition-colors font-display">
                      {adv.title}
                    </h4>
                    <p className="text-[12.5px] text-zinc-500 font-medium leading-relaxed font-sans line-clamp-3">
                      {adv.description}
                    </p>
                  </div>

                  {/* Micro-interactive link showing on hover */}
                  <div className="mt-4 pt-4 border-t border-zinc-200/50 flex justify-between items-center text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                    <span>Explore Metric</span>
                    <span className="text-black group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Detail Modal for Advantage Cards */}
      <AnimatePresence>
        {selectedAdvantage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAdvantage(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-zinc-200 p-6 md:p-8 overflow-hidden z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedAdvantage(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative Trust Badge */}
              <div className="flex gap-2.5 items-center mb-6">
                <div className="w-9 h-9 rounded-full bg-[#fef08a] flex items-center justify-center text-[#ca8a04] border border-amber-300">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-widest block">
                    Vetted Advantage Metric
                  </span>
                  <span className="text-xs font-bold text-black uppercase tracking-wider">
                    Trust System Verified
                  </span>
                </div>
              </div>

              {/* Advantage Modal Content */}
              <div className="space-y-3">
                <span className="text-3xl font-black text-[#ca8a04] block font-display">
                  {selectedAdvantage.num} {selectedAdvantage.title}
                </span>

                <h4 className="text-sm font-semibold text-zinc-900 border-l-2 border-black pl-3 py-0.5">
                  &quot;{selectedAdvantage.description}&quot;
                </h4>

                <p className="text-sm text-zinc-500 leading-relaxed font-sans pt-2">
                  {selectedAdvantage.detailedText}
                </p>
              </div>

              {/* Trust parameters */}
              <div className="mt-6 pt-4 border-t border-zinc-200 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                  <span>Occupational Safety Code:</span>
                  <span className="font-mono font-bold text-emerald-600">IS-400 Approved</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500">
                  <span>Customer Satisfaction Index:</span>
                  <span className="font-mono font-bold text-black">99.8% (SLA Guaranteed)</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
