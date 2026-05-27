"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  Hammer,
  Layers,
  Compass,
  Home,
  Ruler,
  Wrench,
  HardHat,
  ArrowRight,
  X,
  CheckCircle,
  Clock,
  Shield,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactSlider from "@/components/ContactSlider";
import FaqFooterSection from "@/components/FaqFooterSection";

interface Service {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  metric: string;
  image: string;
}

export default function ServicesPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services: Service[] = [
    {
      id: "structural-framing",
      icon: Building2,
      title: "Structural Framing",
      shortDesc: "Heavy-duty steel and wood framing for commercial and residential projects.",
      fullDesc: "Our structural framing division specializes in custom steel-reinforced composite columns and heavy-duty wood framing systems. We utilize laser-guided precision measurement and CAD-integrated designs to ensure perfect alignment and structural integrity for buildings of any scale.",
      features: [
        "Steel-reinforced composite columns",
        "Heavy-duty wood framing",
        "Laser-guided precision",
        "CAD-integrated designs",
      ],
      metric: "450m+ Beams Installed",
      image: "/images/cretonix_hero_bg_1779732718671.png",
    },
    {
      id: "custom-siding",
      icon: Layers,
      title: "Custom Siding",
      shortDesc: "Premium exterior siding solutions with weather-resistant materials.",
      fullDesc: "Transform your property's exterior with our premium siding solutions. We offer a wide range of materials including fiber cement, vinyl, and natural wood options, all engineered to withstand extreme weather conditions while maintaining aesthetic excellence.",
      features: [
        "Fiber cement installation",
        "Weather-resistant materials",
        "Custom color matching",
        "25-year warranty coverage",
      ],
      metric: "99.9% Weather Seal",
      image: "/images/cretonix_slider_1_1779737804374.png",
    },
    {
      id: "concrete-works",
      icon: Compass,
      title: "Architectural Concrete",
      shortDesc: "Precision concrete layouts for foundations and decorative elements.",
      fullDesc: "Our concrete division delivers thermally regulated structural foundations and architectural concrete elements. From polished floors to decorative facades, we engineer concrete solutions that combine durability with aesthetic appeal.",
      features: [
        "Foundation engineering",
        "Polished concrete floors",
        "Decorative facades",
        "Thermal regulation systems",
      ],
      metric: "ASTM C94 Compliant",
      image: "/images/cretonix_slider_2_1779737823866.png",
    },
    {
      id: "deck-fabrication",
      icon: Hammer,
      title: "Deck Fabrication",
      shortDesc: "Custom deck designs with premium composite and hardwood materials.",
      fullDesc: "Create stunning outdoor living spaces with our custom deck fabrication services. We specialize in composite decking, hardwood installations, and multi-level deck systems designed to maximize your outdoor enjoyment.",
      features: [
        "Composite decking options",
        "Hardwood installations",
        "Multi-level designs",
        "Built-in lighting systems",
      ],
      metric: "500+ Decks Built",
      image: "/images/cretonix_step_ready_1779734190032.png",
    },
    {
      id: "home-remodeling",
      icon: Home,
      title: "Home Remodeling",
      shortDesc: "Complete interior and exterior renovation solutions.",
      fullDesc: "Transform your living space with our comprehensive remodeling services. From kitchen renovations to complete home makeovers, our team delivers exceptional craftsmanship that enhances both functionality and value.",
      features: [
        "Kitchen renovations",
        "Bathroom upgrades",
        "Room additions",
        "Whole-home makeovers",
      ],
      metric: "1,200+ Homes Renovated",
      image: "/images/cretonix_step_execute_1779734174113.png",
    },
    {
      id: "porch-construction",
      icon: Ruler,
      title: "Porch & Patio",
      shortDesc: "Elegant porch and patio construction with custom railings.",
      fullDesc: "Enhance your home's curb appeal and outdoor living with our porch and patio construction services. We design and build covered porches, screened enclosures, and open patios with premium materials and expert craftsmanship.",
      features: [
        "Covered porch designs",
        "Screened enclosures",
        "Custom railings",
        "Stone patio work",
      ],
      metric: "800+ Porches Completed",
      image: "/images/cretonix_step_measure_1779734137253.png",
    },
    {
      id: "roofing-systems",
      icon: HardHat,
      title: "Roofing Systems",
      shortDesc: "Commercial and residential roofing with advanced weatherproofing.",
      fullDesc: "Protect your investment with our professional roofing services. We install, repair, and maintain all types of roofing systems including asphalt shingles, metal roofing, and flat commercial roofs with industry-leading warranties.",
      features: [
        "Asphalt shingle installation",
        "Metal roofing systems",
        "Flat roof specialists",
        "Emergency repairs",
      ],
      metric: "50-Year Warranty",
      image: "/images/cretonix_step_calculate_1779734157557.png",
    },
    {
      id: "commercial-builds",
      icon: Wrench,
      title: "Commercial Builds",
      shortDesc: "Full-scale commercial construction and tenant improvements.",
      fullDesc: "From ground-up construction to tenant improvements, our commercial division delivers projects on time and within budget. We specialize in retail spaces, office buildings, and industrial facilities with strict adherence to commercial building codes.",
      features: [
        "Ground-up construction",
        "Tenant improvements",
        "Retail build-outs",
        "Industrial facilities",
      ],
      metric: "2M+ Sq Ft Built",
      image: "/images/cretonix_scaffold_photo_1779733453800.png",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-[#fafafa] selection:bg-black selection:text-white"
      id="services-page"
    >
      {/* Structural grid background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex justify-between px-6 max-w-7xl mx-auto z-0">
        <div className="w-[1px] bg-[#171717] h-full"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden sm:block"></div>
        <div className="w-[1px] bg-[#171717] h-full hidden md:block"></div>
        <div className="w-[1px] bg-[#171717] h-full"></div>
      </div>

      {/* Decorative top grid coordinates */}
      <div className="absolute top-2 left-6 right-6 flex justify-between text-[11px] font-mono text-neutral-300 pointer-events-none select-none z-10 max-w-7xl mx-auto">
        <span>SYS.GRID // LAT_45.24 N</span>
        <span>CRETONIX ARCHITECTS CO.</span>
        <span>VER_8.12_S2</span>
      </div>

      {/* Navbar */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      {/* Services Hero Section */}
      <section className="relative py-16 md:py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mb-8">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-black font-bold">Services</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                  What We Offer
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111111] tracking-tight leading-[1.1] font-display text-display">
                  Premium Construction
                  <br />
                  <span className="text-zinc-400">Services</span>
                </h1>
              </div>

              <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-xl">
                From structural framing to complete renovations, we deliver
                excellence in every project. Our comprehensive services cover
                all aspects of modern construction and remodeling.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  Get Free Estimate
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  href="/about"
                  className="flex items-center gap-2 border border-zinc-300 hover:border-black text-zinc-700 hover:text-black text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300"
                >
                  About Our Team
                </Link>
              </div>
            </div>

            {/* Right Stats */}
            <div className="lg:col-span-5">
              <div className="bg-[#111111] text-white rounded-3xl p-8 space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                    Service Excellence
                  </span>
                  <h3 className="text-xl font-bold font-display">
                    Why Choose Us
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-[#ca8a04] flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block">Licensed & Insured</span>
                      <span className="text-xs text-zinc-400">Full coverage protection</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-[#ca8a04] flex items-center justify-center">
                      <Clock className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block">On-Time Delivery</span>
                      <span className="text-xs text-zinc-400">98.7% schedule adherence</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-[#ca8a04] flex items-center justify-center">
                      <Shield className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block">Warranty Protected</span>
                      <span className="text-xs text-zinc-400">Industry-leading guarantees</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white border-t border-b border-zinc-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04] block mb-3">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tight font-display text-display">
              Comprehensive Service Portfolio
            </h2>
            <p className="text-zinc-500 mt-4 max-w-2xl mx-auto">
              We offer a full range of construction and remodeling services to
              meet all your residential and commercial needs.
            </p>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedService(service)}
                  className="bg-neutral-50 p-6 rounded-2xl border border-neutral-100 hover:border-black hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer group relative overflow-hidden"
                  whileHover={{ y: -6 }}
                >
                  {/* Corner Accent */}
                  <div className="absolute top-0 left-0 w-6 h-6">
                    <div className="absolute top-0 left-0 w-[3px] h-[16px] bg-[#eab308] transition-transform group-hover:scale-y-110 origin-top" />
                    <div className="absolute top-0 left-0 h-[3px] w-[16px] bg-[#eab308] transition-transform group-hover:scale-x-110 origin-left" />
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-zinc-900 group-hover:text-white transition-colors mb-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-bold text-zinc-900 mb-2 font-display group-hover:text-[#ca8a04] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-[12px] text-zinc-500 leading-relaxed mb-4 line-clamp-2">
                    {service.shortDesc}
                  </p>

                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 group-hover:bg-[#fef9c3] rounded-full text-[10px] font-mono font-bold text-zinc-600 group-hover:text-[#ca8a04] transition-colors">
                    {service.metric}
                  </div>

                  {/* View More */}
                  <div className="mt-4 pt-4 border-t border-zinc-200/50 flex justify-between items-center text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-20 bg-[#fafafa] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-zinc-200 shadow-xl group">
              <Image
                src="/images/cretonix_scaffold_photo_1779733453800.png"
                alt="Cretonix construction process"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-zinc-200">
                <span className="text-3xl font-black text-black font-display block">5K+</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  Projects Delivered
                </span>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                  Our Process
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tight leading-tight font-display text-display">
                  How We Deliver
                  <br />
                  Excellence
                </h2>
              </div>

              <div className="space-y-6">
                {[
                  { num: "01", title: "Consultation", desc: "Free on-site assessment and project planning" },
                  { num: "02", title: "Design & Engineering", desc: "CAD-integrated designs with precise calculations" },
                  { num: "03", title: "Construction", desc: "Expert execution with quality materials" },
                  { num: "04", title: "Final Inspection", desc: "Rigorous quality checks and client walkthrough" },
                ].map((step) => (
                  <div key={step.num} className="flex gap-4 items-start">
                    <span className="text-2xl font-black text-[#ca8a04] font-display">{step.num}</span>
                    <div>
                      <h4 className="text-base font-bold text-black">{step.title}</h4>
                      <p className="text-sm text-zinc-500">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsContactOpen(true)}
                className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#b25026] text-white px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase font-display text-display">
            Ready to Start Your Project?
          </h2>
          <p className="text-amber-100 max-w-xl mx-auto">
            Get a free consultation and estimate for your construction or
            remodeling project. Our experts are ready to help.
          </p>
          <button
            onClick={() => setIsContactOpen(true)}
            className="px-8 py-4 rounded-full bg-white text-zinc-900 hover:bg-neutral-100 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl"
          >
            Get Free Estimate
          </button>
        </div>
      </section>

      {/* FAQ and Footer Section */}
      <FaqFooterSection onContactClick={() => setIsContactOpen(true)} />

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-zinc-200 overflow-hidden z-10"
            >
              {/* Image Header */}
              <div className="relative h-48 md:h-56">
                <Image
                  src={selectedService.image}
                  alt={selectedService.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Title Overlay */}
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#eab308] block mb-1">
                    {selectedService.metric}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-white font-display">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="text-zinc-600 leading-relaxed">
                  {selectedService.fullDesc}
                </p>

                {/* Features */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Key Features
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-zinc-700"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-200">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setIsContactOpen(true);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all"
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-3 border border-zinc-300 hover:border-black text-zinc-700 hover:text-black text-[11px] font-bold uppercase tracking-widest rounded-full transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Slider */}
      <ContactSlider
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
