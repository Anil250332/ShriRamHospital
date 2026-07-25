import React, { useRef, useEffect } from "react";
import { Stethoscope, Heart, CalendarRange, Clock, CreditCard } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    icon: CalendarRange,
    value: 20,
    suffix: "+",
    label: "Years of Trust",
  },
  {
    icon: Stethoscope,
    value: 50,
    suffix: "+",
    label: "Expert Doctors",
  },
  {
    icon: Heart,
    value: 25000,
    suffix: "+",
    label: "Happy Patients",
  },
  {
    icon: Clock,
    value: 24,
    suffix: "/7",
    label: "Emergency Support",
  },
  {
    icon: CreditCard,
    value: 100,
    suffix: "%",
    label: "Cashless Insurance",
  },
];

export const TrustStrip: React.FC = () => {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const counters = el.querySelectorAll(".counter-number");
    
    const ctx = gsap.context(() => {
      counters.forEach((counter) => {
        const targetValue = parseInt(counter.getAttribute("data-target") || "0", 10);
        const suffix = counter.getAttribute("data-suffix") || "";
        const countObj = { val: 0 };

        // Set initial state to "0" prior to animation
        counter.textContent = "0" + suffix;

        gsap.to(countObj, {
          val: targetValue,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 95%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            counter.textContent = Math.floor(countObj.val).toLocaleString() + suffix;
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stripRef}
      className="relative z-20 -mt-10 md:-mt-16 px-6 pb-12"
    >
      <div className="mx-auto max-w-300 w-full bg-white backdrop-blur-md border border-slate-100/80 rounded-4xl shadow-[0_24px_60px_rgba(8,77,87,0.05)] p-4 sm:p-6 md:p-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-2 lg:divide-x lg:divide-slate-100">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`
                  ${idx === STATS.length - 1 ? "col-span-2 lg:col-span-1" : "col-span-1 lg:col-span-1"}
                  flex items-center gap-3 p-3 bg-slate-50/60 rounded-2xl border border-slate-100/50
                  sm:flex-col sm:items-center sm:justify-center sm:text-center sm:p-4 sm:bg-transparent sm:border-0
                  transition-all duration-500 hover:scale-[1.04] group cursor-pointer
                `}
              >
                {/* Micro-interactive Icon wrapper */}
                <div className="relative flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-slate-50 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm border border-slate-100/50 shrink-0">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
                  {/* Dashed outer expander ring */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-primary/20 group-hover:scale-120 group-hover:border-primary transition-all duration-500 pointer-events-none" />
                </div>

                {/* Text Wrapper for row alignment on mobile */}
                <div className="flex flex-col sm:items-center">
                  {/* Big brand number */}
                  <div
                    className="font-display text-lg sm:text-4xl font-black text-slate-900 tracking-tight transition-colors duration-300 group-hover:text-primary counter-number leading-none"
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                  >
                    {stat.value.toLocaleString()}{stat.suffix}
                  </div>

                  {/* Uppercase premium subtitle */}
                  <div className="text-[8px] sm:text-[10px] font-extrabold text-slate-400 tracking-widest uppercase mt-1.5 group-hover:text-slate-600 transition-colors leading-none">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
