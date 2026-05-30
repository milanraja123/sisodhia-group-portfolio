"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  MapPin,
  Layers,
  Building2,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface SlideData {
  id: string;
  imageSrc: string;
  tag: string;
  title: string;
  desc: string;
  metric: string;
  location: string;
  specIcon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface HeroSliderAndBannerProps {
  onContactClick: () => void;
}

export default function HeroSliderAndBanner({
  onContactClick,
}: HeroSliderAndBannerProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef(0);

  const slides: SlideData[] = [
    {
      id: "slide1",
      imageSrc: "/images/cretonix_hero_bg_1779732718671.png",
      tag: "Real Estate \& Construction",
      title: "Real Estate \& Construction",
      desc: "Building landmark spaces and infrastructure that define the future of modern India..",
      metric: "450m+ Structural Beams",
      location: "Thornridge Cir., Hawaii",
      specIcon: Building2,
    },
    {
      id: "slide2",
      imageSrc: "/images/cretonix_slider_1_1779737804374.png",
      tag: "Trading \& Commerce",
      title: "Precision-Led Trading at Scale",
      desc: "Connecting markets with integrity — from domestic sourcing to global export operations.",
      metric: "99.9% Tolerance Level",
      location: "Honolulu Coastal Zone",
      specIcon: Layers,
    },
    {
      id: "slide3",
      imageSrc: "/images/cretonix_slider_2_1779737823866.png",
      tag: "Business Consulting",
      title: "Business Consulting",
      desc: "Strategic consulting that transforms challenges into competitive advantages for businesses across India.",
      metric: "ASTM A992 Grade Frames",
      location: "Pacific Tech Hub",
      specIcon: Compass,
    },
    {
      id: "slide4",
      imageSrc: "/images/cretonix_scaffold_photo_1779733453800.png",
      tag: "Infrastructure & Manufacturing",
      title: "Built on Trust, Driven by Quality",
      desc: "Reliable manufacturing operations and infrastructure development delivered on time, every time.",
      metric: "ASTM A992 Grade Frames",
      location: "Pacific Tech Hub",
      specIcon: Compass,
    },
    {
      id: "slide5",
      imageSrc: "/images/Advertising.png",
      tag: "Advertising, Branding & Events",
      title: "Building Visibility, Strengthening Brands",
      desc: "From promotional campaigns to corporate events, we deliver innovative branding and marketing solutions that drive engagement and leave lasting impressions.",
      metric: "ASTM A992 Grade Frames",
      location: "Pacific Tech Hub",
      specIcon: Compass,
    },
  ];

  // Auto-play ticking progress matching luxury automotive and architecture sites
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalTime = 50; // Update progress bar every 50ms
    const slideDuration = 6000; // 6 seconds per slide
    const increment = (intervalTime / slideDuration) * 100;
    const totalSlides = slides.length;

    timerRef.current = setInterval(() => {
      progressRef.current += increment;

      if (progressRef.current >= 100) {
        progressRef.current = 0;
        setProgress(0);
        setCurrentIdx((curr) => (curr + 1) % totalSlides);
      } else {
        setProgress(progressRef.current);
      }
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, slides.length]);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % slides.length);
    progressRef.current = 0;
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
    progressRef.current = 0;
    setProgress(0);
  };

  const selectSlide = (index: number) => {
    setCurrentIdx(index);
    progressRef.current = 0;
    setProgress(0);
  };

  const currentSlide = slides[currentIdx];
  const CurrentIcon = currentSlide.specIcon;

  return (
    <section
      id="hero-slider"
      className="relative w-full overflow-hidden bg-black text-white min-h-[640px] md:min-h-[720px] lg:min-h-[820px] flex items-center"
    >
      {/* Dynamic Cover Picture Background Layer */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={currentSlide.imageSrc}
              alt={currentSlide.title}
              fill
              className="object-cover object-center"
              priority
            />
            {/* Dark elegant cinematic overlay covering the image for legible typography contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141415] via-transparent to-black/30" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative Technical blueprint lines layered subtly over the cover picture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06] flex justify-between px-6 max-w-7xl mx-auto z-[1]">
        <div className="w-[1px] bg-white h-full"></div>
        <div className="w-[1px] bg-white h-full hidden md:block"></div>
        <div className="w-[1px] bg-white h-full hidden lg:block"></div>
        <div className="w-[1px] bg-white h-full"></div>
      </div>

      {/* Hero Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col justify-between h-full">
        {/* Top Floating Banner Notification / Active Status */}
        <div className="mb-8 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs text-zinc-200"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#eab308] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ca8a04]"></span>
            </span>
            {/* <span className="font-mono tracking-wider text-[10px] uppercase font-bold text-zinc-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#eab308]" />
              Cretonix Landmark Portfolio Live Slider
            </span> */}
          </motion.div>
        </div>

        {/* Dynamic Center Panel Containing Hero Title and Project Specs Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          {/* Main Display Typography Banner */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Slide Tagline */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIdx}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2"
                >
                  <span className="h-[2px] w-6 bg-[#eab308]"></span>
                  <span className="text-[11px] font-mono font-black uppercase tracking-[0.2em] text-[#eab308]">
                    {currentSlide.tag}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Dynamic Title */}
            <div className="overflow-hidden min-h-[110px] md:min-h-[140px] flex items-end">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={currentIdx}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] font-display text-display uppercase"
                >
                  {currentSlide.title}
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Slide Sub-description */}
            <div className="min-h-[70px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-zinc-350 text-sm md:text-base leading-relaxed max-w-xl font-medium"
                >
                  {currentSlide.desc}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Live Slider Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link href={"/contact"}>
              <button
                // onClick={onContactClick}
                className="group flex items-center gap-3 bg-[#eab308] hover:bg-[#ca8a04] text-black font-extrabold px-8 py-4.5 rounded-full shadow-lg transition-all duration-300 scale-102 hover:scale-105 cursor-pointer text-[11px] uppercase tracking-widest"
              >
                Discuss Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              </Link>
              {/* <a
                href="#about-us"
                className="inline-flex items-center gap-2 hover:text-[#eab308] text-xs font-mono font-bold uppercase tracking-widest px-4 py-3 border border-white/15 bg-white/5 backdrop-blur-sm rounded-full hover:bg-white/10 transition-colors"
              >
                Learn Specifications
              </a> */}
            </div>
          </div>

          {/* Right Floating Specs Box (Glassmorphic Slider Details Banner) */}
          {/* <div className="lg:col-span-5 w-full flex justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md bg-zinc-950/40 backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden"
              >
               
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#eab308]"></div>

                
                <div className="space-y-4">
                  
                  <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#eab308]">
                      <MapPin className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#eab308]/85 uppercase block font-bold">
                        ACTIVE SITE LOCATION
                      </span>
                      <span className="text-[13.5px] font-bold text-white uppercase tracking-tight">
                        {currentSlide.location}
                      </span>
                    </div>
                  </div>

                  
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                      <CurrentIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block font-bold">
                        ENGINEERING SCALE LIMIT
                      </span>
                      <span className="text-[13.5px] font-bold text-white uppercase tracking-tight">
                        {currentSlide.metric}
                      </span>
                    </div>
                  </div>
                </div>

               
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    OSHA CLASSIFIED VETTED
                  </span>
                  <span>CAD_H_112</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div> */}
        </div>

        {/* Lower Banner Navigation: Dots, Play-Pause, Slide Next/Prev controls */}
        <div className="mt-12 md:mt-20 border-t border-white/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Active slide counting parameters */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-xl font-black text-[#eab308]">
              0{currentIdx + 1}
            </span>
            <div className="flex items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => selectSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-350 cursor-pointer ${
                    currentIdx === i
                      ? "w-8 bg-[#eab308]"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <span className="text-zinc-500">/ 0{slides.length}</span>
          </div>

          {/* Core Interactive Autoplay and Next/Prev Controls */}
          <div className="flex items-center gap-3.5">
            {/* Play Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-zinc-300 hover:text-white cursor-pointer"
              title={isPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Slide Prev Button */}
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>

            {/* Slide Next Button */}
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Sleek Autoplay Linear Progress Bar running under the banner */}
        {isPlaying && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
            <div
              className="h-full bg-[#eab308] transition-all duration-50"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
