"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MapPin } from "lucide-react";
import Link from "next/link";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqFooterSectionProps {
  onContactClick: () => void;
}

export default function FaqFooterSection({
  onContactClick,
}: FaqFooterSectionProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(
    "do-you-offer-free-estimates",
  );
  const [showMapTooltip, setShowMapTooltip] = useState(false);

  const faqs: FaqItem[] = [
    {
      id: "what-types-of-projects-do-you-take-on",
      question: "What types of projects do you take on?",
      answer:
        "We specialize in heavy structural framing, steel reinforcements, exterior custom siding, architectural concrete layouts, deck fabrication, and full-scale high-strength residential renovations. We cater to both major enterprise developments and personal structural projects.",
    },
    {
      id: "do-you-offer-free-estimates",
      question: "Do you offer free estimates?",
      answer:
        "Yes, we offer free, no-obligation estimates to help you plan and budget your project. Our lead structural surveyor and calculation estimator can also conduct a comprehensive on-site analysis.",
    },
    {
      id: "how-long-will-my-project-take",
      question: "How long will my project take?",
      answer:
        "A standard structural skeleton layout takes 1-3 weeks. However, project timelines strictly depend on physical site measurements, engineering complexities, and city alignment approvals. We guarantee strict timeline schedule adherence.",
    },
    {
      id: "can-you-help-with-design-ideas",
      question: "Can you help with design ideas?",
      answer:
        "Absolutely! We work alongside master certified architects to generate balanced 3D wireframes, physical structural dimensions, and advanced custom models perfectly aligned with local environmental constraints.",
    },
    {
      id: "are-you-licensed and-insured?",
      question: "Are you licensed and insured?",
      answer:
        "Yes. Sisodiya Groups is fully licensed, general-liability insured, and bonded. We enforce rigid compliance standards and premium warranty shielding for total client protection.",
    },
    {
      id: "how-do-i-get-started",
      question: "How do I get started?",
      answer:
        "Simply click 'Contact Us' or initiate an estimate above. We will secure an NDA consult, evaluate your site blueprints, and establish cost models to boot the project safely within 24 working hours.",
    },
  ];

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="w-full flex flex-col font-sans" id="faq-and-footer">
      {/* 1. FAQS Section */}
      <section className="bg-[#f5f1ea] py-20 px-6 scroll-mt-6" id="faq">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* FAQ Left Block */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-3">
              <h2 className="text-4xl md:text-5xl font-black text-[#111111] uppercase tracking-tighter leading-none font-display">
                FAQS
              </h2>
              <p className="text-sm text-zinc-650 max-w-sm leading-relaxed font-medium">
                Have questions? Here are some common things landowners and
                developers ask before starting a project with us.
              </p>
            </div>
            <Link href="/contact">
              <button
                // onClick={onContactClick}
                className="group inline-flex items-center justify-center border border-zinc-900 text-zinc-900 bg-transparent hover:bg-zinc-900 hover:text-white transition-all duration-300 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest cursor-pointer shadow-sm hover:shadow-md"
              >
                Contact Us
              </button>
            </Link>
          </div>
          {/* FAQ Accordion Side */}
          <div className="lg:col-span-7 divide-y divide-zinc-300 border-t border-b border-zinc-300">
            {faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="py-5 select-none">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between text-left group/btn cursor-pointer py-1"
                  >
                    <span
                      className={`text-[15px] sm:text-[17px] font-bold tracking-tight transition-colors duration-200 ${
                        isOpen
                          ? "text-[#b25026]"
                          : "text-[#111111] group-hover/btn:text-zinc-700"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`ml-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#b25026]" : "text-zinc-400"}`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-sans pt-3 pb-2 max-w-2xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Heavy Visual Rust Call-To-Action Banner */}
      <section
        className="relative overflow-hidden bg-[#b25026] text-white py-20 px-6"
        id="projects-banner"
      >
        {/* Abstract Circular Saw silhouette backdrop representing dynamic framing & heavy labor */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06] select-none flex items-center justify-center scale-150 transform rotate-12">
          <svg
            viewBox="0 0 100 100"
            className="w-[450px] h-[450px] fill-white animate-[spin_120s_linear_infinite]"
            aria-hidden="true"
          >
            <path d="M50,0 A50,50 0 1,0 100,50 A50,50 0 1,0 50,0 M50,15 A35,35 0 1,1 15,50 A35,35 0 1,1 50,15" />
            <circle cx="50" cy="50" r="10" />
            <polygon points="50,0 54,10 46,10" />
            <polygon points="100,50 90,54 90,46" />
            <polygon points="50,100 46,90 54,90" />
            <polygon points="0,50 10,46 10,54" />
            <polygon points="85,15 76,23 81,27" />
            <polygon points="85,85 76,77 81,73" />
            <polygon points="15,85 24,77 19,73" />
            <polygon points="15,15 24,23 19,27" />
          </svg>
        </div>

        {/* Content Box */}
        <div className="relative max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          <div className="space-y-2 md:space-y-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tighter uppercase font-display text-display">
              WHERE PLANS BECOME PROJECTS
            </h2>
            <p className="text-sm md:text-base text-amber-100 max-w-2xl mx-auto font-medium">
              Let&apos;s bring your plans to life—reach out today to start your
              project with a team you can trust completely.
            </p>
          </div>
          <Link href="/contact">
            <div>
              <button
                // onClick={onContactClick}
                className="px-8 py-4 rounded-full bg-white text-zinc-900 hover:bg-neutral-100 text-[11px] font-bold uppercase tracking-widest transition-all duration-350 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer select-none"
              >
                Contact Us
              </button>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. Master Multi-Column Footer Section */}
      <footer
        className="bg-[#171719] text-[#FAFAFA] pt-16 pb-12 px-6 border-t border-zinc-800"
        id="main-structured-footer"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Top Brand Header Block */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-10 border-b border-zinc-800/80">
            {/* Custom stylized Brand Icon */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-white text-black rounded-lg flex items-center justify-center shadow font-black text-lg">
                S
              </div>
              <div>
                <span className="text-2xl font-black uppercase tracking-tighter text-white font-display block leading-none">
                  Sisodiya
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#ca8a04] font-bold font-mono">
                  Groups
                </span>
              </div>
            </div>

            <div className="max-w-md text-zinc-400 text-xs sm:text-[13px] leading-relaxed">
              With 19+ years in business, Sisodiya Groups offers manpower
              supply, construction services, material trading, and professional
              training & audit services across India.
            </div>
          </div>

          {/* Horizontally Listed Key Services Row (Mockup center aesthetic) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 text-center border-b border-zinc-805/40">
            {[
              "Manpower Supply",
              "Construction",
              "Trading",
              "Training & Audits",
            ].map((service) => (
              <div
                key={service}
                className="py-3 px-1 border border-zinc-800 rounded-xl hover:border-[#ca8a04] hover:bg-zinc-900/50 transition-all duration-300 text-sm font-bold text-white uppercase tracking-wider"
              >
                {service}
              </div>
            ))}
          </div>

          {/* Navigation and Structural Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start py-4">
            {/* Column 1: Navigation */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-[10px] font-mono font-bold text-[#ca8a04] uppercase tracking-[0.2em]">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-[13px] font-semibold text-zinc-400">
                <li>
                  <a
                    href="#sisodiya-app"
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about-us"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#structural-capabilities"
                    className="hover:text-white transition-colors"
                  >
                    Service &amp; Gallery
                  </a>
                </li>
                <li>
                  <button
                    onClick={onContactClick}
                    className="hover:text-white transition-colors bg-transparent border-none p-0 cursor-pointer text-left"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Address with Show on Map */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-[10px] font-mono font-bold text-[#ca8a04] uppercase tracking-[0.2em]">
                Address
              </h4>
              <div className="space-y-3">
                <p className="text-[13px] text-zinc-400 leading-relaxed font-sans font-medium">
                  12, Sarvapriya Vihar, <br className="hidden sm:inline" /> New
                  Delhi — 110 016, India
                </p>

                <div className="relative">
                  <button
                    onClick={() => setShowMapTooltip(!showMapTooltip)}
                    className="text-xs font-mono font-bold text-zinc-200 hover:text-[#ca8a04] flex items-center gap-1 transition-colors group cursor-pointer"
                  >
                    <span>Show on Map</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      &gt;
                    </span>
                  </button>

                  <AnimatePresence>
                    {showMapTooltip && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute bottom-[120%] left-0 bg-white text-black p-3.5 rounded-xl border border-zinc-200 shadow-2xl w-64 z-20 space-y-2 text-xs"
                      >
                        <div className="flex items-center gap-2 font-bold mb-1">
                          <MapPin className="w-3.5 h-3.5 text-red-500" />
                          <span>New Delhi Head Office</span>
                        </div>
                        <p className="text-[11px] text-zinc-500 font-medium font-sans">
                          12, Sarvapriya Vihar. Office hours Mon-Sat 9am to 6pm.
                        </p>
                        <div className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-[10px] font-mono font-bold flex items-center justify-between">
                          <span>Route Transit Ready</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-550 animate-ping" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Column 3: Social Handle */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-[10px] font-mono font-bold text-[#ca8a04] uppercase tracking-[0.2em]">
                Social
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-zinc-800 hover:border-[#ca8a04] flex items-center justify-center text-zinc-400 hover:text-white transition-all bg-zinc-900"
                  aria-label="Visit Facebook profile"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-zinc-800 hover:border-[#ca8a04] flex items-center justify-center text-zinc-400 hover:text-white transition-all bg-zinc-900"
                  aria-label="Visit Instagram profile"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 4: Contact Details (Phone & Email matching mockup) */}
            <div className="md:col-span-3 space-y-5">
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">
                  Direct Line
                </span>
                <p className="text-lg font-black text-white hover:text-[#ca8a04] transition-colors font-display">
                  +91 98100 00000
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[9px] font-bold font-mono text-zinc-500 uppercase tracking-widest block">
                  Email
                </span>
                <p className="text-sm font-semibold text-zinc-300 hover:text-[#ca8a04] transition-colors break-all">
                  info@sisodiyagroups.in
                </p>
              </div>
            </div>
          </div>

          {/* Footer Bottom Row with standard design compliance */}
          <div className="pt-8 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 font-medium">
            <span>&copy; 2026 Sisodiya Groups. All rights reserved.</span>

            {/* <div className="flex items-center gap-4.5">
              <a href="#faq" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="#faq" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
              <a href="#faq" className="hover:text-zinc-300 transition-colors">Cookies Settings</a>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  );
}
