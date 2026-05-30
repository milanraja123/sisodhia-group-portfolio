"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  X,
  CheckCircle,
  Clock,
  Shield,
  Users,
  Factory,
  Package,
  GraduationCap,
  Megaphone,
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

  const services: Service[] = [
    {
      id: "manpower-supply",
      icon: Users,
      title: "Manpower Supply",
      shortDesc: "Skilled, semi-skilled, and unskilled workforce solutions for all sectors.",
      fullDesc: "We provide skilled, semi-skilled, and unskilled manpower solutions for industrial, commercial, and construction sectors. Our workforce services are designed to help businesses maintain productivity, efficiency, and operational reliability with the right talent at the right time.",
      features: [
        "Skilled labor deployment",
        "Semi-skilled workforce",
        "Unskilled manpower",
        "Flexible staffing solutions",
      ],
      metric: "500+ Workers Deployed",
      image: "/images/cretonix_hero_bg_1779732718671.png",
    },
    {
      id: "construction-real-estate",
      icon: Factory,
      title: "Construction – Real Estate & Industrial",
      shortDesc: "Real estate and industrial construction with quality and timely delivery.",
      fullDesc: "SisodiaGroups undertakes real estate and industrial construction projects with a focus on quality, safety, and timely delivery. From infrastructure development to industrial site execution, we provide dependable construction solutions tailored to client requirements.",
      features: [
        "Real estate development",
        "Industrial site execution",
        "Infrastructure projects",
        "Safety-first approach",
      ],
      metric: "100+ Sites Completed",
      image: "/images/cretonix_slider_1_1779737804374.png",
    },
    {
      id: "trading-material-supply",
      icon: Package,
      title: "Trading – Material Supply",
      shortDesc: "Industrial and commercial material supply with competitive pricing.",
      fullDesc: "We specialize in supplying industrial and commercial materials including PPE kits, machinery parts, tools, safety equipment, and operational essentials. Our trading services ensure quality products, competitive pricing, and reliable supply chain support for businesses.",
      features: [
        "PPE kits & safety gear",
        "Machinery parts & tools",
        "Operational essentials",
        "Competitive pricing",
      ],
      metric: "1000+ Products Available",
      image: "/images/cretonix_slider_2_1779737823866.png",
    },
    {
      id: "training-audits",
      icon: GraduationCap,
      title: "Freelance – Training & Audits",
      shortDesc: "Professional training and audit services for organizational excellence.",
      fullDesc: "We offer professional training and audit services to help organizations improve compliance, safety standards, and operational efficiency. Our expert trainers and auditors provide comprehensive assessments and skill development programs tailored to industry needs.",
      features: [
        "Safety compliance training",
        "Operational audits",
        "Skill development programs",
        "Certification assistance",
      ],
      metric: "200+ Audits Completed",
      image: "/images/cretonix_step_execute_1779734174113.png",
    },
    {
      id: "advertising-branding-events",
      icon: Megaphone,
      title: "Advertising, Branding & Events",
      shortDesc: "Creative advertising, branding, and event management for market visibility.",
      fullDesc: "SisodiaGroups provides creative advertising, branding, and event management services to help businesses build strong market visibility and brand identity. From promotional campaigns to corporate events, we deliver impactful solutions that enhance audience engagement.",
      features: [
        "Promotional campaigns",
        "Brand identity design",
        "Corporate event management",
        "Audience engagement strategies",
      ],
      metric: "50+ Events Delivered",
      image: "/images/cretonix_hero_bg_1779732718671.png",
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
        <span>SISODIYA GROUPS</span>
        <span>VER_8.12_S2</span>
      </div>

      {/* Navbar */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      {/* Services Hero Section with Curved Background */}
      <section className="relative pt-16 md:pt-24 pb-32 md:pb-40 px-6 bg-[#b25026] overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-40 left-1/4 w-24 h-24 rounded-full bg-black/10 blur-2xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-white/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-bold">Services</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-amber-200">
                  What We Offer
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] font-display text-display">
                  Professional Business
                  <br />
                  <span className="text-amber-200">Services</span>
                </h1>
              </div>

              <p className="text-base md:text-lg text-amber-100/80 leading-relaxed max-w-xl">
                From manpower solutions to construction, material supply, training, branding, and event management, we deliver reliable and result-driven services tailored to modern business and industrial needs. Our comprehensive solutions are designed to enhance productivity, operational efficiency, brand visibility, and long-term business growth.
              </p>

              {/* <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="group flex items-center gap-2 bg-white hover:bg-amber-50 text-[#b25026] text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  Get Free Estimate
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  href="/about"
                  className="flex items-center gap-2 border-2 border-white/30 hover:border-white text-white hover:bg-white/10 text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300"
                >
                  About Our Team
                </Link>
              </div> */}
            </div>

            {/* Right Stats */}
            <div className="lg:col-span-5">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 space-y-6 border border-white/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2),0_8px_32px_-8px_rgba(0,0,0,0.15)]">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#b25026]">
                    Service Excellence
                  </span>
                  <h3 className="text-xl font-bold font-display text-[#111111]">
                    Why Choose Us
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-100 hover:border-zinc-200 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#b25026]/10 flex items-center justify-center shrink-0 border border-[#b25026]/20">
                      <Users className="w-5 h-5 text-[#b25026]" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block text-[#111111]">Skilled & Reliable Workforce</span>
                      <span className="text-xs text-zinc-500 leading-relaxed">Experienced professionals delivering dependable manpower and business solutions across multiple industries.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-100 hover:border-zinc-200 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#b25026]/10 flex items-center justify-center shrink-0 border border-[#b25026]/20">
                      <Clock className="w-5 h-5 text-[#b25026]" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block text-[#111111]">Quality & Timely Execution</span>
                      <span className="text-xs text-zinc-500 leading-relaxed">We focus on maintaining high-quality standards while ensuring projects and services are delivered on schedule.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-100 hover:border-zinc-200 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#b25026]/10 flex items-center justify-center shrink-0 border border-[#b25026]/20">
                      <Shield className="w-5 h-5 text-[#b25026]" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block text-[#111111]">End-to-End Business Solutions</span>
                      <span className="text-xs text-zinc-500 leading-relaxed">From construction and material supply to training, branding, and events, we provide complete support under one roof.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-100 hover:border-zinc-200 hover:shadow-sm transition-all">
                    <div className="w-10 h-10 rounded-full bg-[#b25026]/10 flex items-center justify-center shrink-0 border border-[#b25026]/20">
                      <CheckCircle className="w-5 h-5 text-[#b25026]" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block text-[#111111]">Client-Focused Approach</span>
                      <span className="text-xs text-zinc-500 leading-relaxed">We deliver customized solutions tailored to business goals, operational efficiency, and long-term growth.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Bottom Shape - Concave Look */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0C240 80 480 120 720 120C960 120 1200 80 1440 0V120H0V0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-white border-b border-zinc-200 px-6">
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
              meet all needs.
            </p>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  initial={{ y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="bg-white p-6 rounded-2xl border border-zinc-100 hover:border-zinc-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15),0_12px_24px_-8px_rgba(0,0,0,0.1)] transition-shadow duration-300 cursor-pointer group relative overflow-hidden"
                >
                  {/* Corner Accent */}
                  <div className="absolute top-0 left-0 w-6 h-6">
                    <div className="absolute top-0 left-0 w-[3px] h-[18px] bg-[#eab308] transition-all duration-300 group-hover:h-[22px]" />
                    <div className="absolute top-0 left-0 h-[3px] w-[18px] bg-[#eab308] transition-all duration-300 group-hover:w-[22px]" />
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-zinc-900 group-hover:text-white transition-all duration-300 mb-5">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-bold text-zinc-900 mb-2 font-display group-hover:text-[#ca8a04] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-[12px] text-zinc-500 leading-relaxed mb-4 line-clamp-2">
                    {service.shortDesc}
                  </p>

                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 group-hover:bg-[#fef9c3] rounded-full text-[10px] font-mono font-bold text-zinc-600 group-hover:text-[#ca8a04] transition-colors duration-300">
                    {service.metric}
                  </div>

                  {/* View More */}
                  <div className="mt-4 pt-4 border-t border-zinc-100 flex justify-between items-center text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                    <span className="group-hover:text-zinc-600 transition-colors">View Details</span>
                    <ArrowRight className="w-3 h-3 text-black group-hover:translate-x-1.5 transition-transform duration-300" />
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
                alt="Sisodiya Groups construction process"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Overlay Badge */}
              {/* <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-zinc-200">
                <span className="text-3xl font-black text-black font-display block">5K+</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  Projects Delivered
                </span>
              </div> */}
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
                  { num: "01", title: "Consultation & Requirement Analysis", desc: "We understand client requirements through detailed discussions and strategic planning to deliver customized solutions across manpower, construction, trading, training, branding, and event services." },
                  { num: "02", title: "Planning & Resource Management", desc: "Our team ensures efficient planning, skilled resource allocation, material sourcing, and process optimization to maintain quality, productivity, and operational efficiency." },
                  { num: "03", title: "Execution & Service Delivery", desc: "We deliver projects and services with a focus on professionalism, safety, reliability, and timely completion while maintaining high industry standards." },
                  { num: "04", title: "Quality Assurance & Client Support", desc: "We conduct thorough quality checks, performance reviews, and client feedback sessions to ensure satisfaction, compliance, and long-term business value." },
                ].map((step) => (
                  <div key={step.num} className="flex gap-4 items-start">
                    <span className="text-2xl font-black text-[#ca8a04] font-display">{step.num}</span>
                    <div>
                      <h4 className="text-base font-bold text-black">{step.title}</h4>
                      <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* <button
                onClick={() => setIsContactOpen(true)}
                className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button> */}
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
          <Link href={"/contacts"}>
          <button
            onClick={() => setIsContactOpen(true)}
            className="px-8 py-4 rounded-full bg-white text-zinc-900 hover:bg-neutral-100 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-xl"
          >
            Contact Us
          </button>
          </Link>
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
