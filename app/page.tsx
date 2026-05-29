"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Building2,
  Layers,
  Compass,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Quote,
  Home as HomeIcon,
  Factory,
  Truck,
  Package,
  MapPin,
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
  const [ambientSound, setAmbientSound] = useState(false);
  const [currentReviewPage, setCurrentReviewPage] = useState(0);

  const clientReviews = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Project Manager",
      avatar: "RK",
      review: "Sisodiya Groups delivered exceptional manpower solutions for our construction project. Their team was professional, skilled, and always on time. Highly recommended!",
      date: "March, 2024",
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Business Owner",
      avatar: "PS",
      review: "We've been partnering with Sisodiya Groups for our material supply needs for over 3 years. Their quality and reliability is unmatched in the industry.",
      date: "January, 2024",
    },
    {
      id: 3,
      name: "Amit Verma",
      role: "Site Engineer",
      avatar: "AV",
      review: "The training programs offered by Sisodiya Groups transformed our workforce. The audits were thorough and helped us achieve compliance standards.",
      date: "February, 2024",
    },
    {
      id: 4,
      name: "Sunita Patel",
      role: "Real Estate Developer",
      avatar: "SP",
      review: "From planning to execution, Sisodiya Groups handled our construction project flawlessly. Their 19+ years of experience truly shows in their work quality.",
      date: "December, 2023",
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Operations Head",
      avatar: "VS",
      review: "The industrial construction expertise of Sisodiya Groups is remarkable. They delivered our factory project ahead of schedule with excellent quality.",
      date: "November, 2023",
    },
    {
      id: 6,
      name: "Meera Joshi",
      role: "HR Director",
      avatar: "MJ",
      review: "Sisodiya Groups has been our trusted partner for manpower supply. Their workers are well-trained, disciplined, and consistently exceed expectations.",
      date: "October, 2023",
    },
  ];

  const reviewsPerPage = 3;
  const totalPages = Math.ceil(clientReviews.length / reviewsPerPage);
  const currentReviews = clientReviews.slice(
    currentReviewPage * reviewsPerPage,
    (currentReviewPage + 1) * reviewsPerPage
  );

  const nextReviews = () => {
    setCurrentReviewPage((prev) => (prev + 1) % totalPages);
  };

  const prevReviews = () => {
    setCurrentReviewPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Portfolio projects data
  const portfolioProjects = [
    {
      id: "residential-1",
      icon: HomeIcon,
      category: "Residential",
      title: "Sisodiya Heights",
      location: "Bhopal, MP",
      description: "Premium residential complex featuring 120 luxury apartments with modern amenities and sustainable design.",
    },
    {
      id: "commercial-1",
      icon: Building2,
      category: "Commercial",
      title: "Vidya Commerce Hub",
      location: "Indore, MP",
      description: "State-of-the-art commercial complex with 50,000 sq ft of retail and office space in prime location.",
    },
    {
      id: "infrastructure-1",
      icon: Truck,
      category: "Infrastructure",
      title: "NH-12 Bypass Road",
      location: "Madhya Pradesh",
      description: "25 km highway bypass project improving connectivity and reducing urban congestion.",
    },
    {
      id: "industrial-1",
      icon: Factory,
      category: "Industrial",
      title: "Rajputana Industrial Park",
      location: "Dewas, MP",
      description: "Modern industrial park spanning 100 acres with advanced infrastructure for manufacturing units.",
    },
    {
      id: "residential-2",
      icon: HomeIcon,
      category: "Residential",
      title: "GreenVille Township",
      location: "Jabalpur, MP",
      description: "Integrated township with 500+ homes, parks, schools, and community facilities.",
    },
    {
      id: "export-1",
      icon: Package,
      category: "Export Facility",
      title: "Agro Export Terminal",
      location: "Bhopal, MP",
      description: "Cold storage and processing facility enabling agricultural exports to international markets.",
    },
  ];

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
    <div className="relative min-h-screen bg-[#fafafa] selection:bg-black selection:text-white" id="sisodiya-app">
      {/* Structural grid background lines representation for elegant draft blueprint look */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex justify-between px-6 max-w-7xl mx-auto z-0">
        <div className="w-[1px] bg-[#171717] h-full"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden sm:block"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden md:block"></div>
        <div className="w-[1px] bg-[#171717] h-full"></div>
      </div>

      {/* Decorative top grid coordinates */}
      <div className="absolute top-2 left-6 right-6 flex justify-between text-[11px] font-mono text-neutral-300 pointer-events-none select-none z-10 max-w-7xl mx-auto">
        <span>SYS.GRID // LAT_28.56 N</span>
        <span>SISODIYA GROUPS</span>
        <span>EST. 2005</span>
      </div>

      {/* Navbar with Contact button handler */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      {/* Hero Section Carousel with slider banner and elegant full-cover picture aspect */}
      <HeroSliderAndBanner onContactClick={() => setIsContactOpen(true)} />

      {/* About Us Section with interactive key metrics and scaffold showcase */}
      {/* <AboutUsSection /> */}

      {/* Advantages Section showing why people trust our company */}
      <AdvantagesSection />

      {/* How We Work Section showcasing our multi-phase construction timeline */}
      {/* <HowWeWorkSection /> */}

      {/* Our Portfolio Section */}
      <section id="portfolio" className="bg-[#fafafa] py-20 px-6 scroll-mt-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#b25026] block mb-3">
              Our Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#171717] tracking-tight font-display text-display mb-4">
              Impact Through{" "}
              <span className="text-[#b25026]">Strategic Excellence</span>
            </h2>
            <p className="text-zinc-500 max-w-2xl mx-auto leading-relaxed">
              A selection of landmark projects that reflect our commitment to quality, scale, and lasting community impact.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {portfolioProjects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  initial={{ y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-100 hover:border-zinc-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15),0_12px_24px_-8px_rgba(0,0,0,0.1)] transition-shadow duration-300 relative overflow-hidden group cursor-pointer"
                >
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#b25026] bg-[#b25026]/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-[#b25026] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-lg font-bold text-zinc-900 mb-2 font-display group-hover:text-[#b25026] transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#b25026]" />
                    <span>{project.location}</span>
                  </div>

                  {/* Description */}
                  <p className="text-[13.5px] text-zinc-500 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Corner Accent line */}
                  <div className="absolute top-0 left-0 w-0 h-[3px] bg-[#b25026] group-hover:w-full transition-all duration-500" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      
      {/* <section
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
            {segments.map((seg) => {
              const Icon = seg.icon;
              return (
                <motion.div
                  key={seg.id}
                  initial={{ y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-zinc-100 hover:border-zinc-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15),0_12px_24px_-8px_rgba(0,0,0,0.1)] transition-shadow duration-300 relative overflow-hidden group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-zinc-900 group-hover:text-white transition-all duration-300 mb-6">
                    <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 mb-2 font-display group-hover:text-[#ca8a04] transition-colors duration-300">
                    {seg.title}
                  </h3>

                  <p className="text-xs text-[#ca8a04] font-mono font-bold mb-4">
                    {seg.metric}
                  </p>

                  <p className="text-[13.5px] text-zinc-500 leading-relaxed mb-4">
                    {seg.desc}
                  </p>

                  
                  <div className="absolute top-0 right-0 w-10 h-[3px] bg-zinc-200 group-hover:bg-[#eab308] transition-all duration-300 group-hover:w-12" />
                  <div className="absolute top-0 right-0 w-[3px] h-10 bg-zinc-200 group-hover:bg-[#eab308] transition-all duration-300 group-hover:h-12" />
                </motion.div>
              );
            })}
          </div>

         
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
      </section> */}

      {/* Client Reviews Section */}
      <section className="py-20 bg-[#b25026] px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-amber-200 block mb-3">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight font-display text-display">
              What our{" "}
              <span className="text-amber-200">Clients</span> say
            </h2>
            <p className="text-amber-100/80 mt-4 max-w-xl mx-auto">
              Our clients are happy with our services and continue to trust us for their business needs.
            </p>
          </div>

          {/* Reviews Carousel */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevReviews}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-[#b25026] flex items-center justify-center shadow-lg hover:bg-amber-50 transition-colors"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextReviews}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-[#b25026] flex items-center justify-center shadow-lg hover:bg-amber-50 transition-colors"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 md:px-12">
              {currentReviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -8 }}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-white/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25),0_12px_24px_-8px_rgba(0,0,0,0.15)] transition-shadow duration-300 cursor-pointer"
                >
                  {/* User Info */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#b25026] to-[#8b3d1d] flex items-center justify-center text-white font-bold text-sm">
                      {review.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111111] font-display">
                        {review.name}
                      </h4>
                      <p className="text-xs text-zinc-500">{review.role}</p>
                    </div>
                  </div>

                  {/* Quote Icon */}
                  <div className="mb-3">
                    <Quote className="w-6 h-6 text-[#b25026] opacity-50" />
                  </div>

                  {/* Review Text */}
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {review.review}
                  </p>

                  {/* Date */}
                  <p className="text-xs font-mono text-[#b25026] font-medium">
                    {review.date}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReviewPage(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentReviewPage === index
                      ? "bg-white w-6"
                      : "bg-white/40 hover:bg-white/60"
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion, Rust CTA Banner, and Multi-Column Footer */}
      <FaqFooterSection onContactClick={() => setIsContactOpen(true)} />

      {/* Floating interactive sound/ambient helper as neat craftsman detail */}
      {/* <div className="fixed bottom-6 left-6 z-40 hidden md:block">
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

        
        {ambientSound && (
          <div className="hidden">
            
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
      </div> */}

      {/* Discuss Project Slider Off-canvas drawer */}
      <ContactSlider isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
