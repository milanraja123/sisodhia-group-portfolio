"use client";

import { Ruler, Calculator, Armchair, Hammer } from "lucide-react";
import Image from "next/image";

interface StepItem {
  num: string;
  title: string;
  description: string;
  imageSrc: string;
  imgAlt: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function HowWeWorkSection() {
  const steps: StepItem[] = [
    {
      num: "01.",
      title: "Measurements",
      description: "You leave a request for a free site evaluation and meet with a lead surveyor or master structural architect directly on site.",
      imageSrc: "/images/cretonix_step_measure_1779734137253.png",
      imgAlt: "Architect plotting measurements and floor plans with classic tape ruler",
      icon: Ruler,
    },
    {
      num: "02.",
      title: "Calculation",
      description: "Within 24 hours, we detail all structural tolerances, estimate raw resources limits, and send a transparent quote to you for approval.",
      imageSrc: "/images/cretonix_step_calculate_1779734157557.png",
      imgAlt: "Structural cost estimator calculating dynamic budget metrics on laptop",
      icon: Calculator,
    },
    {
      num: "03.",
      title: "Execution of work",
      description: "At the scheduled window, our skilled team of crane operators, welders, and builders begins assembling the heavy physical steel skeleton grid.",
      imageSrc: "/images/cretonix_step_execute_1779734174113.png",
      imgAlt: "Qualified elite builders executing structural phase inside new workspace",
      icon: Hammer,
    },
    {
      num: "04.",
      title: "Repairs are ready",
      description: "You walk through the completed construction with our lead inspector, approve the engineering standards, and accept the final handed-off system.",
      imageSrc: "/images/cretonix_step_ready_1779734190032.png",
      imgAlt: "Happy client stakeholders celebrating inside finished architectural space",
      icon: Armchair,
    },
  ];

  return (
    <section id="how-we-work" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-zinc-200 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block matching requested design pattern */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24 space-y-4">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#ca8a04]">
              How we work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight font-display text-display leading-tight">
              Here&apos;s what we can do
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-550 leading-relaxed font-sans font-medium">
            Even if you are less into custom architectural blueprints and more focused on simple spatial optimization, we offer complete tailored variations.
          </p>
        </div>

        {/* Timeline Grid Layout */}
        <div className="relative mt-8">
          {/* Centered vertical running line (Desktop-only to look sleek and clean) */}
          <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-zinc-200/80 -translate-x-1/2 hidden lg:block" />

          <div className="space-y-16 md:space-y-24 lg:space-y-36">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 1;
              const StepIcon = step.icon;

              return (
                <div
                  key={step.num}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative ${
                    isEven ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step Text Side */}
                  <div
                    className={`space-y-4 md:space-y-6 ${
                      isEven ? "lg:order-2 lg:pl-12" : "lg:order-1 lg:pr-12 lg:text-right"
                    }`}
                  >
                    <div className={`flex flex-col ${isEven ? "lg:items-start" : "lg:items-end"}`}>
                      {/* Numeric Indicator */}
                      <span className="text-2xl font-black text-[#ca8a04] tracking-wide font-display mb-1">
                        {step.num}
                      </span>

                      {/* Step Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-black tracking-tight font-display text-display">
                        {step.title}
                      </h3>
                    </div>

                    <p
                      className={`text-[13.5px] text-zinc-500 font-medium leading-relaxed max-w-md ${
                        isEven ? "lg:mr-auto" : "lg:ml-auto"
                      }`}
                    >
                      {step.description}
                    </p>

                    {/* Quality micro-metric */}
                    <div
                      className={`flex items-center gap-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold ${
                        isEven ? "" : "lg:justify-end"
                      }`}
                    >
                      <StepIcon className="w-3.5 h-3.5 text-zinc-400" />
                      <span>SLA Verified Phase {idx + 1}</span>
                    </div>
                  </div>

                  {/* Step Image Side */}
                  <div className={`${isEven ? "lg:order-1" : "lg:order-2"} relative group`}>
                    {/* Visual Card Frame */}
                    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-zinc-200 shadow-md group-hover:shadow-xl transition-all duration-500">
                      {/* Corner Bracket details giving dynamic architectural blueprints vibes */}
                      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none z-10">
                        <div className="absolute top-4 right-4 w-[2px] h-4 bg-[#eab308]" />
                        <div className="absolute top-4 right-4 h-[2px] w-4 bg-[#eab308]" />
                      </div>

                      <div className="relative aspect-[16/10]">
                        <Image
                          src={step.imageSrc}
                          alt={step.imgAlt}
                          fill
                          className="object-cover transition-transform duration-1000 group-hover:scale-103"
                        />
                      </div>

                      {/* Light Overlay hover shading */}
                      <div className="absolute inset-0 bg-black/5 opacity-40 mix-blend-multiply group-hover:opacity-10 transition-opacity" />
                    </div>

                    {/* Timeline Node Connector (on vertical central axis - Desktop only) */}
                    <div
                      className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-[#FAFAFA] bg-[#ca8a04] shadow-md hidden lg:block z-10 ${
                        isEven ? "left-0 -translate-x-[40px]" : "right-0 translate-x-[40px]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Small motivational quote footer */}
        <div className="mt-20 md:mt-28 p-6 text-center bg-white border border-zinc-250/80 rounded-2xl max-w-xl mx-auto shadow-sm">
          <p className="text-xs text-zinc-500 leading-normal font-sans italic font-medium">
            &quot;At Cretonix, custom scale measurements, raw calculation algorithms, on-site labor standards, and structural warranty safeguards are built directly into one cohesive, effortless schedule.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
