"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Testimonial } from "@/types";

const testimonialsData: Testimonial[] = [
  {
    id: "1",
    name: "Alex Sterling",
    role: "Lead Architect",
    company: "MetroCorp Developments",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    rating: 5,
    quote: "Cretonix entirely re-imagined our commercial masterplan workflow. Their blend of steel integrity and digital precision saved us months.",
  },
  {
    id: "2",
    name: "Sarah Jenkins",
    role: "Managing Director",
    company: "Apex Luxury Living",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    rating: 4.9,
    quote: "Unmatched craftsmanship. The team handled complex geometric cantilever beams beautifully, adhering strictly to safety specifications.",
  },
  {
    id: "3",
    name: "Marcus Thorne",
    role: "Project Manager",
    company: "Aether Grid Industrial",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    rating: 4.8,
    quote: "Highly modern techniques. Their on-site welding safety culture was flawless, and the structural skeleton was completed well ahead of schedule.",
  },
];

export default function TestimonialCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showFullReview, setShowFullReview] = useState(false);

  const nextTestimonial = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const activeTestimonial = testimonialsData[currentIndex];

  return (
    <div
      onClick={() => setShowFullReview(!showFullReview)}
      className="bg-white text-[#111111] p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-md border border-zinc-200 relative overflow-hidden transition-all duration-300 hover:border-zinc-300 hover:shadow-lg cursor-pointer w-full group/card"
      id="consumers-testimonials-card"
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <div>
          <p className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase mb-0.5">
            Consumers
          </p>
          <h4 className="text-[15px] font-bold text-[#111111] tracking-tight leading-tight">
            Testimonials
          </h4>
        </div>

        {/* Stacked Avatars */}
        <div className="flex items-center">
          {testimonialsData.map((t, idx) => (
            <div
              key={t.id}
              className="w-7 h-7 rounded-full border-2 border-white overflow-hidden -ml-2 first:ml-0 transition-transform duration-300 hover:scale-110 hover:z-10 relative"
              style={{ zIndex: 10 - idx }}
            >
              <Image
                src={t.avatar}
                alt={t.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
          <div className="w-7 h-7 rounded-full border-2 border-white bg-zinc-100 text-[9px] font-bold text-zinc-600 flex items-center justify-center -ml-2 z-0">
            +3
          </div>
        </div>
      </div>

      <div className="h-px bg-zinc-100 w-full my-3" />

      {/* Main Quote / Quick view */}
      <div className="relative min-h-[75px] mb-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-1.5"
          >
            <p className="text-zinc-600 text-sm leading-relaxed italic line-clamp-3">
              &quot;{activeTestimonial.quote}&quot;
            </p>
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="text-xs font-bold text-[#111111]">
                  {activeTestimonial.name}
                </p>
                <p className="text-[10px] text-zinc-400 font-medium">
                  {activeTestimonial.role}, {activeTestimonial.company}
                </p>
              </div>

              {/* Individual Rating display */}
              <div className="flex items-center gap-0.5 bg-zinc-50 px-2 py-0.5 rounded border border-zinc-200">
                <Star className="w-3 h-3 fill-black text-black" />
                <span className="text-[11px] font-mono font-bold text-[#111111]">
                  {activeTestimonial.rating}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between mt-2.5">
        <div className="flex items-center gap-1 bg-black text-white px-3 py-1.5 rounded-full">
          <span className="text-[11px] font-bold tracking-wider uppercase">
            4.9/5
          </span>
          <Star className="w-3 h-3 fill-white text-white" />
          <span className="text-[9px] text-zinc-400 ml-1 uppercase font-bold tracking-wider">Reviews</span>
        </div>

        {/* Navigation arrows for clients */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={prevTestimonial}
            className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextTestimonial}
            className="w-7 h-7 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
