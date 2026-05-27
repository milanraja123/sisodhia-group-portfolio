"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Send,
  CheckCircle,
  Shield,
  Mail,
  User,
  Phone,
  MapPin,
  Clock,
  Building2,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ContactSlider from "@/components/ContactSlider";
import { ProjectForm } from "@/types";

export default function ContactPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formData, setFormData] = useState<ProjectForm>({
    name: "",
    email: "",
    projectType: "Commercial",
    budget: "$100k - $500k",
    details: "",
  });
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        projectType: "Commercial",
        budget: "$100k - $500k",
        details: "",
      });
      setPhone("");
    }, 1500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "(913) 297-3000",
      subtext: "Mon-Fri 7am-5pm",
    },
    {
      icon: Mail,
      label: "Email",
      value: "elitecontractor66@gmail.com",
      subtext: "24hr response time",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "18495 South Ridgeview Road",
      subtext: "Olathe, KS, USA",
    },
    {
      icon: Clock,
      label: "Business Hours",
      value: "Mon - Fri: 7am - 5pm",
      subtext: "Sat: 8am - 2pm",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-[#fafafa] selection:bg-black selection:text-white"
      id="contact-page"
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

      {/* Contact Hero Section */}
      <section className="relative py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 mb-8">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-black font-bold">Contact</span>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04] block mb-3">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111111] tracking-tight leading-[1.1] font-display text-display mb-6">
              Let&apos;s Build
              <br />
              <span className="text-zinc-400">Together</span>
            </h1>
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
              Ready to start your construction project? Get in touch with our
              team for a free consultation and estimate.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="bg-white p-6 rounded-2xl border border-zinc-200 hover:border-black hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 block mb-1">
                    {info.label}
                  </span>
                  <p className="text-sm font-bold text-black">{info.value}</p>
                  <p className="text-xs text-zinc-500 mt-1">{info.subtext}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Form Section */}
      <section className="py-16 bg-white border-t border-b border-zinc-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Side - Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#fafafa] rounded-3xl border border-zinc-200 p-8 md:p-10">
                {!isSubmitted ? (
                  <>
                    <div className="mb-8">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#ca8a04] block mb-2">
                        Project Inquiry
                      </span>
                      <h2 className="text-2xl md:text-3xl font-black text-[#111111] tracking-tight font-display text-display">
                        Request a Free Estimate
                      </h2>
                      <p className="text-sm text-zinc-500 mt-2">
                        Fill out the form below and our team will get back to
                        you within 24 hours.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                            <input
                              type="text"
                              required
                              placeholder="John Smith"
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                            <input
                              type="email"
                              required
                              placeholder="john@company.com"
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black transition-colors"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                          <input
                            type="tel"
                            placeholder="(555) 123-4567"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black transition-colors"
                          />
                        </div>
                      </div>

                      {/* Project Type */}
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                          Project Type
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {["Commercial", "Industrial", "Residential", "Custom Work"].map(
                            (type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, projectType: type })
                                }
                                className={`py-2.5 px-3 text-xs font-bold rounded-xl text-center border cursor-pointer transition-all ${
                                  formData.projectType === type
                                    ? "bg-black border-black text-white"
                                    : "bg-white hover:bg-zinc-50 border-zinc-200 text-zinc-600"
                                }`}
                              >
                                {type}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                          Estimated Budget
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) =>
                            setFormData({ ...formData, budget: e.target.value })
                          }
                          className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 px-4 text-sm text-zinc-700 focus:outline-none focus:border-black transition-colors cursor-pointer"
                        >
                          <option value="<$100k">&lt; $100,000</option>
                          <option value="$100k - $500k">$100,000 - $500,000</option>
                          <option value="$500k - $2M">$500,000 - $2,000,000</option>
                          <option value="$2M+">$2,000,000 +</option>
                        </select>
                      </div>

                      {/* Project Details */}
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                          Project Details
                        </label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                          <textarea
                            rows={5}
                            required
                            placeholder="Tell us about your project requirements, timeline, and any specific details..."
                            value={formData.details}
                            onChange={(e) =>
                              setFormData({ ...formData, details: e.target.value })
                            }
                            className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black transition-colors resize-none"
                          />
                        </div>
                      </div>

                      {/* Security Note */}
                      <div className="bg-white border border-zinc-200 rounded-xl p-4 flex items-start gap-3">
                        <Shield className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-xs text-zinc-500 leading-relaxed">
                          <strong className="text-zinc-700">Secure & Confidential:</strong>{" "}
                          Your information is protected with enterprise-grade security.
                          We never share your data with third parties.
                        </p>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing Request...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Submit Request
                          </>
                        )}
                      </button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-200 text-emerald-600 mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-black text-[#111111] mb-3 font-display">
                      Request Received!
                    </h3>
                    <p className="text-sm text-zinc-500 max-w-md mb-8 leading-relaxed">
                      Thank you for reaching out. Our team will review your project
                      details and contact you within 24 business hours with a
                      detailed estimate.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href="/"
                        className="flex items-center gap-2 bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-xl transition-colors"
                      >
                        Back to Home
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={handleReset}
                        className="px-6 py-3 border border-zinc-300 hover:border-black text-zinc-700 hover:text-black text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all"
                      >
                        Submit Another
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right Side - Info */}
            <div className="lg:col-span-5 space-y-8">
              {/* Quick Contact Card */}
              <div className="bg-[#111111] text-white rounded-3xl p-8">
                <div className="space-y-1 mb-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                    Direct Line
                  </span>
                  <h3 className="text-xl font-bold font-display">
                    Prefer to Call?
                  </h3>
                </div>

                <p className="text-zinc-400 text-sm mb-6">
                  Speak directly with our project consultants for immediate
                  assistance.
                </p>

                <a
                  href="tel:9132973000"
                  className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/15 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#ca8a04] flex items-center justify-center">
                    <Phone className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <span className="text-xl font-black font-display block group-hover:text-[#ca8a04] transition-colors">
                      (913) 297-3000
                    </span>
                    <span className="text-xs text-zinc-400">
                      Mon-Fri 7am-5pm
                    </span>
                  </div>
                </a>
              </div>

              {/* Office Location Card */}
              <div className="bg-white rounded-3xl border border-zinc-200 p-8">
                <div className="space-y-1 mb-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#ca8a04]">
                    Head Office
                  </span>
                  <h3 className="text-xl font-bold text-black font-display">
                    Visit Our Office
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-black">
                        18495 South Ridgeview Road
                      </p>
                      <p className="text-sm text-zinc-500">Olathe, KS, USA</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-black">
                        Business Hours
                      </p>
                      <p className="text-sm text-zinc-500">
                        Mon-Fri: 7am - 5pm
                      </p>
                      <p className="text-sm text-zinc-500">Sat: 8am - 2pm</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-black">
                        Structural Depot
                      </p>
                      <p className="text-sm text-zinc-500">
                        Equipment yard open 7am-5pm daily
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-6 h-40 bg-zinc-100 rounded-xl border border-zinc-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                    <span className="text-xs text-zinc-400 font-mono">
                      Interactive Map
                    </span>
                  </div>
                </div>
              </div>

              {/* Services Quick Links */}
              <div className="bg-[#fafafa] rounded-3xl border border-zinc-200 p-8">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-4">
                  Explore Services
                </span>
                <div className="space-y-2">
                  {[
                    "Structural Framing",
                    "Home Remodeling",
                    "Commercial Builds",
                    "Custom Decks",
                  ].map((service) => (
                    <Link
                      key={service}
                      href="/services"
                      className="flex items-center justify-between py-2.5 px-4 bg-white rounded-xl border border-zinc-200 hover:border-black hover:shadow-sm transition-all group"
                    >
                      <span className="text-sm font-medium text-zinc-700 group-hover:text-black">
                        {service}
                      </span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#b25026] text-white px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase font-display text-display">
            Ready to Start Building?
          </h2>
          <p className="text-amber-100 max-w-xl mx-auto">
            Join thousands of satisfied clients who trusted Cretonix with their
            construction projects.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:9132973000"
              className="px-8 py-4 rounded-full bg-white text-zinc-900 hover:bg-neutral-100 text-[11px] font-bold uppercase tracking-widest transition-all shadow-md hover:shadow-xl flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <Link
              href="/services"
              className="px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-zinc-900 text-[11px] font-bold uppercase tracking-widest transition-all"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#171719] text-[#FAFAFA] py-12 px-6 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white text-black rounded-lg flex items-center justify-center shadow font-black text-lg">
                C
              </div>
              <div>
                <span className="text-xl font-black uppercase tracking-tighter text-white font-display block leading-none">
                  Cretonix
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#ca8a04] font-bold font-mono">
                  Contractors LLC
                </span>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-zinc-400">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-white transition-colors">
                About
              </Link>
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-xs text-zinc-500">
              &copy; 2026 Cretonix Contractors LLC
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Slider (for navbar button) */}
      <ContactSlider
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
