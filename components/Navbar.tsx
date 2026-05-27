"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

interface NavbarProps {
  onContactClick?: () => void;
}

interface NavItem {
  label: string;
  href: string;
}

export default function Navbar(_props: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="relative z-40 max-w-7xl mx-auto px-6 py-6 md:py-8" id="cretonix-navbar">
      <div className="flex items-center justify-between">
        {/* Logo (Reflecting AXIOM/Cretonix hybrid minimalist brand) */}
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center transition-transform duration-500 group-hover:rotate-90">
            <span className="w-3" style={{ height: "2px", backgroundColor: "#fff" }} />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase text-black font-display text-display">
            Cretonix
          </span>
        </Link>

        {/* Desktop Menu using clean uppercase links */}
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer py-1.5 ${
                  isActive(item.href)
                    ? "text-[#111111]"
                    : "text-zinc-400 hover:text-black"
                }`}
              >
                {item.label}
              </Link>

              {/* Subtle underline indicator matching the theme */}
              {isActive(item.href) && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black" />
              )}
              {!isActive(item.href) && (
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-300" />
              )}
            </div>
          ))}
        </div>

        {/* Get Quote Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="group flex items-center gap-2 bg-[#111111] hover:bg-zinc-800 text-white text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            Get Quote
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 text-zinc-300" />
          </Link>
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
            <div key={item.label} className="border-b border-zinc-100 pb-2 last:border-none last:pb-0">
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full text-left text-[11px] font-bold uppercase tracking-widest py-1.5 block ${
                  isActive(item.href) ? "text-black" : "text-zinc-500 hover:text-black"
                }`}
              >
                {item.label}
              </Link>
            </div>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest py-3 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2"
          >
            Get Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </nav>
  );
}
