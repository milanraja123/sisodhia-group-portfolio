"use client";

import { HardHat } from "lucide-react";

export default function CircularSticker() {
  return (
    <div className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center select-none" id="build-project-sticker">
      {/* stark contrast black circular backing with border */}
      <div className="absolute inset-0 bg-black rounded-full shadow-lg border border-zinc-800 flex items-center justify-center">
        {/* Center icon in pure white container */}
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center text-black shadow-inner transition-transform duration-300 hover:scale-110">
          <HardHat className="w-5 h-5 md:w-6 md:h-6 text-black" />
        </div>
      </div>

      {/* Rotating SVG circular text path in matching white tone */}
      <svg
        viewBox="0 0 100 100"
        className="absolute w-full h-full pointer-events-none animate-[spin_16s_linear_infinite]"
      >
        <defs>
          <path
            id="circlePath"
            d="M 50, 50 m -38, 0 a 38,38 0 1, 1 76, 0 a 38,38 0 1, 1 -76, 0"
          />
        </defs>
        <text className="font-bold text-[7.5px] tracking-[0.24em] uppercase fill-white">
          <textPath href="#circlePath" startOffset="0%">
            BUILD YOUR PROJECT • TRUSTED SYSTEM •
          </textPath>
        </text>
      </svg>
    </div>
  );
}
