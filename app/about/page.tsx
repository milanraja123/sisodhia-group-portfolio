"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Building2,
  HardHat,
  Award,
  Target,
  Users,
  Shield,
  Clock,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactSlider from "@/components/ContactSlider";
import FaqFooterSection from "@/components/FaqFooterSection";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  const milestones = [
    {
      year: "2009",
      title: "Foundation Established",
      desc: "Cretonix was founded with a vision to revolutionize structural engineering standards.",
    },
    {
      year: "2014",
      title: "500th Project Milestone",
      desc: "Reached our 500th successful project completion with zero structural failures.",
    },
    {
      year: "2018",
      title: "ISO 9001 Certification",
      desc: "Achieved international quality management certification for construction excellence.",
    },
    {
      year: "2021",
      title: "Sustainability Initiative",
      desc: "Launched our eco-friendly construction program using recycled steel composites.",
    },
    {
      year: "2024",
      title: "5000+ Projects Completed",
      desc: "Celebrated over 5,000 successful projects across residential and commercial sectors.",
    },
  ];

  const coreValues = [
    {
      id: "precision",
      title: "Precision Engineering",
      desc: "Every measurement matters. We employ laser-guided surveying and CAD-integrated design protocols.",
      icon: Target,
    },
    {
      id: "safety",
      title: "Uncompromising Safety",
      desc: "OSHA-compliant operations with 1.2M+ hours logged without occupational incidents.",
      icon: Shield,
    },
    {
      id: "teamwork",
      title: "Collaborative Excellence",
      desc: "250+ skilled professionals working in synchronized harmony across all project phases.",
      icon: Users,
    },
    {
      id: "reliability",
      title: "On-Time Delivery",
      desc: "98.7% of projects delivered within scheduled timelines with zero compromise on quality.",
      icon: Clock,
    },
  ];

  const teamMembers = [
    {
      id: "ceo",
      name: "Marcus Chen",
      role: "Chief Executive Officer",
      exp: "25+ Years Experience",
      specialty: "Strategic Operations & Development",
    },
    {
      id: "cto",
      name: "Elena Rodriguez",
      role: "Chief Technical Officer",
      exp: "20+ Years Experience",
      specialty: "Structural Engineering & Innovation",
    },
    {
      id: "coo",
      name: "David Okafor",
      role: "Chief Operations Officer",
      exp: "18+ Years Experience",
      specialty: "Project Management & Logistics",
    },
    {
      id: "lead",
      name: "Sarah Mitchell",
      role: "Lead Architect",
      exp: "15+ Years Experience",
      specialty: "Sustainable Design & Planning",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-[#fafafa] selection:bg-black selection:text-white"
      id="about-page"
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

      {/* About Hero Section */}
      <section className="relative py-16 md:py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mb-8">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-black font-bold">About Us</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                  Our Story
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111111] tracking-tight leading-[1.1] font-display text-display">
                  Building Dreams
                  <br />
                  <span className="text-zinc-400">Since 2009</span>
                </h1>
              </div>

              <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-xl">
                For over 15 years, Cretonix has been at the forefront of
                structural engineering excellence. We don&apos;t just build
                structures — we engineer legacies that stand the test of time.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <Link
                  href="/#structural-capabilities"
                  className="flex items-center gap-2 border border-zinc-300 hover:border-black text-zinc-700 hover:text-black text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300"
                >
                  View Services
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-zinc-200 shadow-xl group">
                <Image
                  src="/images/cretonix_hero_bg_1779732718671.png"
                  alt="Cretonix construction site showcasing structural excellence"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Floating Stats Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-zinc-200 shadow-lg">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <span className="text-2xl font-black text-black font-display block">
                        15+
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Years
                      </span>
                    </div>
                    <div className="border-x border-zinc-200">
                      <span className="text-2xl font-black text-black font-display block">
                        5K+
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Projects
                      </span>
                    </div>
                    <div>
                      <span className="text-2xl font-black text-black font-display block">
                        250+
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Experts
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="py-20 bg-[#111111] text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight font-display text-display">
                Engineering Excellence,
                <br />
                Delivered with Integrity
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                At Cretonix, our mission is to deliver structural solutions that
                exceed industry standards while maintaining the highest levels
                of safety, sustainability, and client satisfaction. We believe
                every project is an opportunity to showcase engineering
                brilliance.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium text-zinc-300">
                    ISO 9001 Certified
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium text-zinc-300">
                    OSHA Compliant
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium text-zinc-300">
                    Fully Insured
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-white border-t border-b border-zinc-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04] block mb-3">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tight font-display text-display">
              Our Core Values
            </h2>
            <p className="text-zinc-500 mt-4 max-w-2xl mx-auto">
              These principles guide every decision we make and every structure
              we build.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.id}
                  onMouseEnter={() => setHoveredValue(index)}
                  onMouseLeave={() => setHoveredValue(null)}
                  className="bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-100 hover:border-black hover:bg-white hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
                  whileHover={{ y: -4 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-zinc-900 group-hover:text-white transition-colors mb-6">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-zinc-900 mb-2 font-display">
                    {value.title}
                  </h3>

                  <p className="text-[13px] text-zinc-500 leading-relaxed">
                    {value.desc}
                  </p>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-8 h-[2px] bg-zinc-200 group-hover:bg-black transition-colors" />
                  <div className="absolute top-0 right-0 w-[2px] h-8 bg-zinc-200 group-hover:bg-black transition-colors" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#fafafa] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Header */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04] block">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tight leading-tight font-display text-display">
                Milestones That
                <br />
                Define Us
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed">
                From humble beginnings to industry leadership, every milestone
                represents our commitment to excellence.
              </p>
            </div>

            {/* Timeline */}
            <div className="lg:col-span-8">
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-6 top-0 bottom-0 w-[2px] bg-zinc-200" />

                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="relative pl-12 md:pl-16"
                    >
                      {/* Dot */}
                      <div className="absolute left-2.5 md:left-4.5 top-1.5 w-3 h-3 rounded-full bg-[#ca8a04] border-4 border-[#fafafa]" />

                      <div className="bg-white p-6 rounded-2xl border border-zinc-200 hover:border-zinc-300 hover:shadow-md transition-all">
                        <span className="text-[10px] font-mono font-bold text-[#ca8a04] uppercase tracking-widest">
                          {milestone.year}
                        </span>
                        <h3 className="text-lg font-bold text-black mt-2 font-display">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-zinc-500 mt-2 leading-relaxed">
                          {milestone.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 bg-white border-t border-zinc-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04] block mb-3">
              Meet the Team
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#111111] tracking-tight font-display text-display">
              Leadership Excellence
            </h2>
            <p className="text-zinc-500 mt-4 max-w-2xl mx-auto">
              Our leadership team brings decades of combined experience in
              structural engineering and construction management.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-neutral-50 rounded-2xl border border-neutral-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                {/* Avatar Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-zinc-400 flex items-center justify-center">
                    <HardHat className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[9px] font-mono font-bold text-zinc-600">
                    {member.exp}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-black font-display">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#ca8a04] uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                  <p className="text-[12px] text-zinc-500 mt-3 leading-relaxed">
                    {member.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-[#111111] text-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <Building2 className="w-8 h-8 mx-auto text-[#ca8a04] mb-3" />
              <span className="text-4xl md:text-5xl font-black font-display block">
                5K+
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Projects Completed
              </span>
            </div>
            <div className="space-y-2">
              <HardHat className="w-8 h-8 mx-auto text-[#ca8a04] mb-3" />
              <span className="text-4xl md:text-5xl font-black font-display block">
                250+
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Expert Team
              </span>
            </div>
            <div className="space-y-2">
              <Award className="w-8 h-8 mx-auto text-[#ca8a04] mb-3" />
              <span className="text-4xl md:text-5xl font-black font-display block">
                35+
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Industry Awards
              </span>
            </div>
            <div className="space-y-2">
              <Clock className="w-8 h-8 mx-auto text-[#ca8a04] mb-3" />
              <span className="text-4xl md:text-5xl font-black font-display block">
                15+
              </span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Years Experience
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ and Footer Section */}
      <FaqFooterSection onContactClick={() => setIsContactOpen(true)} />

      {/* Contact Slider */}
      <ContactSlider
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
