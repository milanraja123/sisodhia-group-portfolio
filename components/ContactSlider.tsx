"use client";

import { useState } from "react";
import { X, Send, CheckCircle, Shield, Mail, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectForm } from "@/types";

interface ContactSliderProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactSlider({ isOpen, onClose }: ContactSliderProps) {
  const [formData, setFormData] = useState<ProjectForm>({
    name: "",
    email: "",
    projectType: "Commercial",
    budget: "$100k - $500k",
    details: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate server ingestion
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Clean form after submission
      setFormData({
        name: "",
        email: "",
        projectType: "Commercial",
        budget: "$100k - $500k",
        details: "",
      });
    }, 1500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0f172a] z-50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl border-l border-neutral-100 flex flex-col overflow-hidden"
            id="discuss-project-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100 bg-zinc-50/50">
              <div>
                <span className="text-xs font-mono text-zinc-500 font-bold uppercase tracking-widest">
                  Partner with Sisodiya Groups
                </span>
                <h3 className="text-xl font-bold text-neutral-900 tracking-tight text-display">
                  Discuss Your Project
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 font-sans">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name field */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                      <input
                        type="text"
                        required
                        placeholder="Alex Peterson"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                      <input
                        type="email"
                        required
                        placeholder="alex@development.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#111111] focus:outline-none focus:border-black focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Segment */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                      Project Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Commercial", "Industrial", "Residential", "Custom Work"].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`py-2 px-3 text-xs font-bold rounded-lg text-center border cursor-pointer transition-all ${
                            formData.projectType === type
                              ? "bg-black border-black text-white"
                              : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-600"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Estimated Budget */}
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 tracking-widest uppercase mb-1.5">
                      Project Budget Limit
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-4 text-sm text-zinc-700 focus:outline-none focus:border-black focus:bg-white transition-colors cursor-pointer"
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
                      Tell us about your architectural ideas
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Include details about site coordinates, physical measurements, structure parameters..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-4 text-sm text-[#111111] focus:outline-none focus:border-black focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  {/* Safety Assurance Badge */}
                  <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex items-start gap-2.5">
                    <Shield className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-zinc-500 leading-normal">
                      <strong>Secure Consultation Guarantee:</strong> Sisodiya Groups enforces complete confidentiality on project details, timelines, and budgetary records.
                    </p>
                  </div>

                  {/* Action button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing Blueprint Requirements...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        Submit Request for Review
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center border border-zinc-200 text-black mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-[#111111] mb-2 font-display">
                    Blueprint Received, Thank You!
                  </h4>
                  <p className="text-sm text-zinc-500 max-w-sm mb-8 leading-relaxed">
                    Our lead structural estimator and master architect are reviewing your details. Expect a contact callback or detailed pricing schedule within 24 working hours.
                  </p>
                  <div className="space-y-3 w-full">
                    <button
                      onClick={onClose}
                      className="w-full bg-black hover:bg-zinc-800 text-white text-[11px] font-bold uppercase tracking-widest py-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Return to Website
                    </button>
                    <button
                      onClick={handleReset}
                      className="text-[10px] font-bold uppercase tracking-widest text-[#111111] hover:text-zinc-650 transition-colors"
                    >
                      Submit Another Blueprint
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
