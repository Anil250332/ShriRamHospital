import React, { useRef, useEffect } from "react";
import { CalendarCheck, Shield, ClipboardList, Heart, Ambulance } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STEPS = [
  {
    icon: CalendarCheck,
    title: "Book Appointment",
    description: "Easily request your consultation online or via emergency hotline in under a minute.",
  },
  {
    icon: Ambulance,
    title: "Visit Hospital",
    description: "Walk into our modern, sterile facility and receive a warm greeting from our reception panel.",
  },
  {
    icon: ClipboardList,
    title: "Detailed Diagnosis",
    description: "Undergo diagnostic tests using advanced 3T MRI, low-dose CT scans, or laboratory diagnostics.",
  },
  {
    icon: Shield,
    title: "Specialized Treatment",
    description: "Receive personalized care following research-backed clinical protocols led by chief specialists.",
  },
  {
    icon: Heart,
    title: "Complete Recovery",
    description: "Follow customized rehabilitation and wellness pathways to ensure sustainable, long-term health.",
  },
];

export const PatientJourney: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bar = progressBarRef.current;
    if (!section || !bar) return;

    const ctx = gsap.context(() => {
      // Line drawing animation linked to scroll progress
      gsap.fromTo(
        bar,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 55%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );

      // Trigger node styling updates and text highlights as they are scrolled past
      const items = section.querySelectorAll(".journey-item");
      items.forEach((item) => {
        const node = item.querySelector(".journey-node");
        const contents = item.querySelectorAll(".journey-content");

        if (node && contents.length > 0) {
          gsap.fromTo(
            node,
            {
              scale: 0.85,
              backgroundColor: "#F1F5F9",
              borderColor: "#E2E8F0",
              color: "#94A3B8",
              boxShadow: "0px 0px 0px rgba(14, 165, 233, 0)",
            },
            {
              scale: 1.1,
              backgroundColor: "#0B5C68",
              borderColor: "#0ea5e9",
              color: "#FFFFFF",
              boxShadow: "0px 0px 24px rgba(14, 165, 233, 0.65)",
              scrollTrigger: {
                trigger: item,
                start: "top 60%",
                toggleActions: "play reverse play reverse",
              },
            }
          );

          gsap.fromTo(
            contents,
            { opacity: 0, y: 32, filter: "blur(12px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 70%",
                toggleActions: "play reverse play reverse",
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="py-12.5 md:py-17.5 lg:py-22.5 bg-slate-50/45 bg-grid-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 right-1/4 -z-10 h-100 w-100 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-120 w-120 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            PATIENT EXPERIENCE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Your Clinical Journey
          </h2>
          <p className="text-slate-500 text-base">
            From the initial consultation to final recovery, we guide you at each stage with transparency.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Central Vertical Line */}
          <div className="absolute left-7.25 sm:left-1/2 top-10 bottom-10 w-0.5 bg-slate-100 -translate-x-1/2">
            <div
              ref={progressBarRef}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#0ea5e9] to-[#0B5C68] origin-top"
              style={{ height: "0%" }}
            >
              {/* Glowing Indicator Dot at the leading edge */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-cyan-400 border-2 border-white rounded-full shadow-[0_0_12px_#0ea5e9,0_0_4px_#0ea5e9] animate-pulse" />
            </div>
          </div>

          {/* Timeline Steps */}
          <div className="space-y-12 sm:space-y-16">
            {JOURNEY_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="journey-item relative flex flex-col sm:flex-row items-start sm:items-center justify-between"
                >
                  {/* Left Column (Desktop) */}
                  <div className={`w-full sm:w-[45%] hidden sm:block ${isEven ? "text-right" : "invisible"}`}>
                    <div className="journey-content space-y-2">
                      <span className="text-xs font-bold text-primary tracking-wide">
                        STAGE 0{index + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-sm ml-auto">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Node */}
                  <div className="absolute left-7.25 sm:left-1/2 z-10 -translate-x-1/2 flex items-center justify-center">
                    <div className="journey-node rounded-full border-4 border-white bg-slate-100 text-slate-400 p-3 shadow-md transition-all duration-300">
                      <StepIcon className="h-6 w-6 stroke-[1.5]" />
                    </div>
                  </div>

                  {/* Right Column / Mobile content */}
                  <div className={`w-full sm:w-[45%] pl-20 sm:pl-0 ${isEven ? "sm:invisible" : "text-left"}`}>
                    <div className="journey-content space-y-2">
                      <span className="text-xs font-bold text-primary tracking-wide">
                        STAGE 0{index + 1}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed sm:max-w-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
