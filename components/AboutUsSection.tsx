"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Building2, HardHat, Award, Layers, X, ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";

interface ProjectItem {
  id: string;
  name: string;
  location: string;
  year: string;
  scale: string;
}

export default function AboutUsSection() {
  const [showProjectsModal, setShowProjectsModal] = useState(false);

  const stats = [
    {
      id: "completed",
      value: "5K+",
      title: "Projects Completed",
      desc: "Delivering excellence in every build, every time",
      icon: Building2,
    },
    {
      id: "professionals",
      value: "250+",
      title: "Skilled Professionals",
      desc: "Experts driven by precision, passion, and experience.",
      icon: HardHat,
    },
    {
      id: "excellence",
      value: "35+",
      title: "Industry Excellence",
      desc: "Leading with innovative solutions that set standards.",
      icon: Award,
    },
    {
      id: "materials",
      value: "1M+",
      title: "Tons of Materials",
      desc: "Providing quality resources to meet all project needs.",
      icon: Layers,
    },
  ];

  const showcaseProjects: ProjectItem[] = [
    {
      id: "p1",
      name: "Sisodiya Heights",
      location: "Thornridge Cir., Hawaii",
      year: "2025",
      scale: "450m+ Composite Columns",
    },
    {
      id: "p2",
      name: "Imperial Trans-Span Bridge",
      location: "Honolulu Coastal Zone",
      year: "2024",
      scale: "12,000 Ton Tension Skeletons",
    },
    {
      id: "p3",
      name: "Axiom Thermal Terminal",
      location: "Maui Distribution Hub",
      year: "2025",
      scale: "99.9% Thermal Tolerance Guard",
    },
    {
      id: "p4",
      name: "The Obsidian Monolith",
      location: "Pacific Tech Corridor",
      year: "2023",
      scale: "High-Strength ASTM A992 Steel Frame",
    },
  ];

  return (
    <section id="about-us" className="py-20 bg-[#FAFAFA] border-t border-zinc-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Grid matching image layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 items-start">
          <div className="md:col-span-5 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
              About Us
            </span>
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest leading-relaxed">
              Innovative Solutions for <br /> Modern Construction
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-2xl md:text-3xl lg:text-[2.1rem] font-bold text-black tracking-tight leading-tight font-display text-display">
              Committed to Redefining Construction Standards with Innovation, Expertise, and Unwavering Dedication to Excellence
            </h2>
          </div>
        </div>

        {/* Content Layout: Scaffold image + Stat Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Scaffold Photo Panel (5 columns on large screen) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:h-full min-h-[300px] border border-zinc-200 shadow-md group/scaffold">
              {/* Construction scaffolding image */}
              <Image
                src="/images/cretonix_scaffold_photo_1779733453800.png"
                alt="Professional construction site by Sisodiya Groups"
                fill
                className="object-cover transition-transform duration-1000 group-hover/scaffold:scale-105"
              />
              {/* Overlay shadow tint */}
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply transition-opacity duration-500 group-hover/scaffold:bg-black/15" />

              {/* Dynamic Interactive Projects Badge */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setShowProjectsModal(true)}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#f59e0b] hover:bg-[#d97706] text-black font-extrabold uppercase tracking-widest text-[11px] flex flex-col items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group/btn cursor-pointer select-none"
                  aria-label="View Completed Projects"
                >
                  <span className="transform transition-transform duration-500 group-hover/btn:rotate-12">
                    Projects
                  </span>
                  <span className="text-[8px] font-mono font-medium tracking-normal text-black/70 mt-1 block">
                    Click to View
                  </span>
                </button>
              </div>

              {/* Live Status indicator */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200 text-[10px] font-mono text-zinc-600 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#10b981] animate-pulse"></span>
                <span>Active Framework</span>
              </div>
            </div>
          </div>

          {/* Stats Cards (7 columns on large screen) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl border border-zinc-100 hover:border-zinc-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15),0_12px_24px_-8px_rgba(0,0,0,0.1)] transition-shadow duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Stat Value + Icon Row */}
                  <div className="flex items-start justify-between">
                    <span className="text-3xl md:text-4xl font-black tracking-tight text-black font-display text-display leading-none">
                      {stat.value}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center text-black border border-zinc-200 transition-all duration-300 group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Stat Header Description */}
                  <div className="mt-6">
                    <h4 className="text-[14.5px] font-bold text-black tracking-tight uppercase leading-none group-hover:text-[#ca8a04] transition-colors duration-300">
                      {stat.title}
                    </h4>
                    <p className="text-[12px] text-zinc-500 mt-2.5 leading-relaxed font-sans font-medium">
                      {stat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stunning Interactive Modal Panel for Projects */}
      <AnimatePresence>
        {showProjectsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProjectsModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-zinc-200 p-6 md:p-8 overflow-hidden z-10"
            >
              {/* Subtle top design lines resembling structural graph paper */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ca8a04] via-black to-[#ca8a04]"></div>

              {/* Close Button */}
              <button
                onClick={() => setShowProjectsModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-black hover:bg-zinc-100 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title Header */}
              <div className="mb-6">
                <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-widest block mb-1">
                  System Registry // Landmark Scope
                </span>
                <h3 className="text-xl font-bold text-black font-display text-display">
                  Landmark Projects Portfolio
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Active steel framework limits, high-strength structural welding, & tension spans.
                </p>
              </div>

              {/* Projects List */}
              <div className="space-y-4">
                {showcaseProjects.map((p) => (
                  <div
                    key={p.id}
                    className="group/item flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h5 className="text-sm font-bold text-black">{p.name}</h5>
                        <span className="text-[9px] font-mono bg-zinc-200/80 px-1.5 py-0.5 rounded text-zinc-600 font-bold">
                          {p.year}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
                        <MapPin className="w-3 h-3 text-zinc-400" />
                        <span>{p.location}</span>
                      </div>
                    </div>

                    <div className="mt-2.5 sm:mt-0 flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-zinc-200/50 pt-2.5 sm:pt-0">
                      <span className="text-[11px] font-mono text-[#ca8a04] font-bold bg-white px-2.5 py-1 rounded-md border border-zinc-200 shadow-sm">
                        {p.scale}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/item:text-black transition-colors" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Small Info Footer */}
              <div className="mt-6 pt-4 border-t border-zinc-200 flex justify-between items-center text-[10px] text-zinc-400 font-mono">
                <span>NDAS PROTECTED BLUEPRINTS</span>
                <span>SYSTEM ID: CPX_909</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
