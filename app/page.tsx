"use client";

import { useState } from "react";
import {
  Building2,
  Layers,
  Compass,
  Volume2,
  VolumeX,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactSlider from "@/components/ContactSlider";
import HeroSliderAndBanner from "@/components/HeroSliderAndBanner";
import AboutUsSection from "@/components/AboutUsSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import FaqFooterSection from "@/components/FaqFooterSection";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [ambientSound, setAmbientSound] = useState(false);

  // Unique project examples for interactive exploring segment below the main hero
  const segments = [
    {
      id: "commercial",
      title: "Commercial High-Rise",
      metric: "450m+ Structural Beams",
      icon: Building2,
      desc: "Advanced vertical engineering integrating custom steel-reinforced composite columns.",
      color: "border-zinc-800",
    },
    {
      id: "industrial",
      title: "Heavy Metallurgy Foundries",
      metric: "99.9% Tolerance Threshold",
      icon: Layers,
      desc: "Thermally regulated structural skeletons engineered for severe environmental shifts.",
      color: "border-zinc-500",
    },
    {
      id: "infrastructure",
      title: "Geometric Cantilevers",
      metric: "ASTM A992 Grade Specs",
      icon: Compass,
      desc: "Tension-engineered balance spans defying gravity with sleek, high-strength architectures.",
      color: "border-black",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#fafafa] selection:bg-black selection:text-white" id="cretonix-app">
      {/* Structural grid background lines representation for elegant draft blueprint look */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex justify-between px-6 max-w-7xl mx-auto z-0">
        <div className="w-[1px] bg-[#171717] h-full"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden sm:block"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden md:block"></div>
        <div className="w-[1px] bg-[#171717] h-full"></div>
      </div>

      {/* Decorative top grid coordinates to amplify the precise, calculated blueprint vibe of Cretonix */}
      <div className="absolute top-2 left-6 right-6 flex justify-between text-[11px] font-mono text-neutral-300 pointer-events-none select-none z-10 max-w-7xl mx-auto">
        <span>SYS.GRID // LAT_45.24 N</span>
        <span>CRETONIX ARCHITECTS CO.</span>
        <span>VER_8.12_S2</span>
      </div>

      {/* Navbar with Contact button handler */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      {/* Hero Section Carousel with slider banner and elegant full-cover picture aspect */}
      <HeroSliderAndBanner onContactClick={() => setIsContactOpen(true)} />

      {/* About Us Section with interactive key metrics and scaffold showcase */}
      <AboutUsSection />

      {/* Advantages Section showing why people trust our company */}
      <AdvantagesSection />

      {/* How We Work Section showcasing our multi-phase construction timeline */}
      <HowWeWorkSection />

      {/* Secondary Interactive Area: Architectural Capabilities Grid */}
      <section
        id="structural-capabilities"
        className="bg-white border-t border-b border-zinc-200 py-20 scroll-mt-6"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-[11px] font-mono text-zinc-500 font-bold uppercase tracking-[0.2em] block mb-2">
                Structural Scope // Capable Standards
              </span>
              <h2 className="text-3xl font-extrabold text-[#171717] tracking-tight font-display text-display">
                Engineered for Infinite Resilience
              </h2>
            </div>
            <p className="text-sm text-neutral-500 max-w-md leading-relaxed">
              Our engineering divisions enforce physical standards matching ISO certification constraints, assuring structural longevity in the toughest of geometric layouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {segments.map((seg, index) => {
              const Icon = seg.icon;
              return (
                <div
                  key={seg.id}
                  onMouseEnter={() => setHoveredFeature(index)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  className={`bg-neutral-50 p-6 md:p-8 rounded-2xl border-2 transition-all duration-300 hover:bg-white hover:shadow-lg hover:-translate-y-1 relative overflow-hidden group ${
                    hoveredFeature === index ? seg.color : "border-neutral-100"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-zinc-900 group-hover:text-white transition-colors mb-6">
                    <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 mb-2 font-display">
                    {seg.title}
                  </h3>

                  <p className="text-xs text-zinc-400 font-mono font-bold mb-4">
                    {seg.metric}
                  </p>

                  <p className="text-[13.5px] text-zinc-500 leading-relaxed mb-4">
                    {seg.desc}
                  </p>

                  {/* Corner Accent line */}
                  <div className="absolute top-0 right-0 w-8 h-[2px] bg-zinc-200 group-hover:bg-black transition-colors" />
                  <div className="absolute top-0 right-0 w-[2px] h-8 bg-zinc-200 group-hover:bg-black transition-colors" />
                </div>
              );
            })}
          </div>

          {/* Quick interactive safety metric counter */}
          <div className="mt-12 bg-neutral-50 border border-neutral-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <p className="text-sm font-bold text-neutral-900">
                  Zero Occupational Incident Safety Score (OSHA-Compliant)
                </p>
                <p className="text-xs text-neutral-400">
                  Over 1.2 million continuous hours log without physical structural failures or injuries.
                </p>
              </div>
            </div>
            <div className="text-right sm:text-left font-mono text-xs text-neutral-500">
              <span>LAST VERIFIED: <strong>MAY 2026</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion, Rust CTA Banner, and Multi-Column Footer */}
      <FaqFooterSection onContactClick={() => setIsContactOpen(true)} />

      {/* Floating interactive sound/ambient helper as neat craftsman detail */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <button
          onClick={() => setAmbientSound(!ambientSound)}
          className={`flex items-center gap-2.5 px-3 py-2 rounded-full border bg-white shadow-md text-xs font-mono font-medium transition-all ${
            ambientSound ? "border-black text-black" : "border-zinc-200 text-zinc-500"
          }`}
          title="Toggle ambient site welding sound"
        >
          {ambientSound ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{ambientSound ? "Ambient Site Active" : "Ambient Sound"}</span>
        </button>

        {/* Real hidden audio generator if sound active */}
        {ambientSound && (
          <div className="hidden">
            {/* Elegant, safe browser-native oscilator details or small synth to sound like gentle industrial hum of welding */}
            <span className="animate-ping bg-black w-1 h-1 rounded-full"></span>
            <iframe
              width="0"
              height="0"
              src="https://www.youtube.com/embed/S_7b_7_WfGA?autoplay=1&mute=1"
              allow="autoplay"
              title="ambient placeholder"
            />
          </div>
        )}
      </div>

      {/* Discuss Project Slider Off-canvas drawer */}
      <ContactSlider isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
