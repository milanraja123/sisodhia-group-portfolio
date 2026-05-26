"use client";

import { useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  const navItems = ["Home", "About", "Service", "Blog", "Pages"];

  return (
    <nav className="relative z-40 max-w-7xl mx-auto px-6 py-6 md:py-8" id="cretonix-navbar">
      <div className="flex items-center justify-between">
        {/* Logo (Reflecting AXIOM/Cretonix hybrid minimalist brand) */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center transition-transform duration-500 group-hover:rotate-90">
            <span className="w-3" style={{ height: "2px", backgroundColor: "#fff" }} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-black font-display text-display">
            Cretonix
          </span>
        </div>

        {/* Desktop Menu using clean uppercase links */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <div key={item} className="relative group">
              <button
                onClick={() => setActiveTab(item)}
                className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer py-1.5 ${
                  activeTab === item
                    ? "text-[#111111]"
                    : "text-zinc-400 hover:text-black"
                }`}
              >
                {item}
                {item === "Pages" && (
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:rotate-180 transition-transform duration-200" />
                )}
              </button>

              {/* Subtle underline indicator matching the theme */}
              {activeTab === item && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black" />
              )}
              {activeTab !== item && (
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-300" />
              )}

              {/* Minimal Dropdown for 'Pages' */}
              {item === "Pages" && (
                <div className="absolute top-[120%] right-0 hidden group-hover:block bg-white shadow-lg border border-zinc-200 rounded-lg py-3 w-48 text-left transition-opacity duration-300 z-50 animate-in fade-in-50 slide-in-from-top-2">
                  <a href="#completed-projects" className="block px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:bg-zinc-50 hover:text-black">Completed Work</a>
                  <a href="#testimonials" className="block px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:bg-zinc-50 hover:text-black">Client Reviews</a>
                  <a href="#our-philosophy" className="block px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:bg-zinc-50 hover:text-black">Our Philosophy</a>
                  <a href="#faq" className="block px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:bg-zinc-50 hover:text-black">Faq & Guidance</a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Button in Clean Minimalism spec (Uppercase tracking black pill) */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onContactClick}
            className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            Contact
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 text-zinc-300" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 border border-zinc-200 rounded-lg text-zinc-500 hover:text-black transition-all hover:bg-zinc-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-[100%] left-0 right-0 mx-6 mt-2 bg-white border border-zinc-100 rounded-xl shadow-xl z-50 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 md:hidden">
          {navItems.map((item) => (
            <div key={item} className="border-b border-zinc-100 pb-2 last:border-none last:pb-0">
              <button
                onClick={() => {
                  setActiveTab(item);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left text-[11px] font-bold uppercase tracking-widest py-1.5 ${
                  activeTab === item ? "text-black" : "text-zinc-500 hover:text-black"
                }`}
              >
                {item}
              </button>
            </div>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onContactClick();
            }}
            className="w-full text-center bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest py-3 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2"
          >
            Contact
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
