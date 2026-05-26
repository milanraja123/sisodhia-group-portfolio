"use client";

import { useState } from "react";
import { HardHat, CloudSun, Building2, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export default function LocationDetails() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative inline-block" id="location-details-pin">
      {/* Interactive Trigger */}
      <div
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => setShowTooltip(!showTooltip)}
        className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md px-4.5 py-3 rounded-full shadow-md border border-zinc-200 hover:shadow-lg hover:border-black transition-all duration-300 cursor-pointer select-none group"
      >
        {/* Concentric Double Circle Icon matches the exact visual */}
        <div className="relative w-5 h-5 flex items-center justify-center">
          <span className="absolute w-5 h-5 rounded-full border border-black animate-ping opacity-25"></span>
          <span className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-black"></span>
          </span>
        </div>

        <div className="text-left">
          <p className="text-[13px] font-bold text-black tracking-tight transition-colors group-hover:text-zinc-600">
            Thornridge Cir.
          </p>
          <p className="text-[11px] text-zinc-500 font-medium">
            Shiloh, Hawaii 81063
          </p>
        </div>
      </div>

      {/* Elegant Telemetry Tooltip popover */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-[115%] left-1/2 -translate-x-1/2 bg-[#171717] text-white p-4.5 rounded-2xl shadow-xl w-64 border border-neutral-800 z-30"
          >
            {/* Target indicator arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-[#171717] rotate-45 border-r border-b border-neutral-800"></div>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <span className="text-[10px] font-mono text-zinc-300 font-bold uppercase tracking-wider">
                  Live Site Telemetry
                </span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>

              {/* Detail Items */}
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>
                    <strong>Project:</strong> Cretonix Skyslates
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <HardHat className="w-3.5 h-3.5 text-zinc-400" />
                  <span>
                    <strong>Phase:</strong> Welding Skeleton Grid
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <CloudSun className="w-3.5 h-3.5 text-zinc-400" />
                  <span>
                    <strong>Weather:</strong> 74°F • Clear & Calm Winds
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    <strong>Safety Index:</strong> Class A (100%)
                  </span>
                </div>
              </div>

              <div className="bg-neutral-800/60 p-2 rounded-lg text-[10px] text-neutral-400 flex items-center justify-between">
                <span>Active Crane Rigging</span>
                <span className="font-mono text-zinc-300">#04 &amp; #07</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
