import React, { useRef, useEffect } from "react";
import { HeartPulse, Stethoscope, Activity, Phone } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Parallax scroll animation for floating cards
      const cards = section.querySelectorAll(".floating-card");
      cards.forEach((card, idx) => {
        // Alternating directional offset speeds for a fluid parallax float feel
        const direction = idx % 2 === 0 ? -1 : 1;
        const movement = (idx + 1) * 35 * direction;

        gsap.to(card, {
          y: movement,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[radial-gradient(circle_at_75%_60%,#0ea5e9_0%,#0f766e_35%,#053e46_70%,#032c32_100%)] pt-32 pb-24 md:pt-40 md:pb-36 lg:min-h-[95vh] lg:flex lg:items-center text-white"
    >
      {/* Background soft glow elements */}
      <div className="absolute top-0 right-0 -z-10 h-150 w-150 rounded-full bg-teal-600/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-100 w-100 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col justify-center space-y-8 order-2 lg:order-1"
        >
          {/* Badge */}


          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Healthcare Built Around <br className="hidden sm:inline" />
            People, <span className="bg-linear-to-r from-amber-300 via-yellow-100 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(245,158,11,0.35)] font-black">Not Patients.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-cyan-50/80 max-w-xl leading-relaxed font-sans"
          >
            Experience premium clinical solutions designed specifically for your well-being. We coordinate world-class specialists with daylit, state-of-the-art diagnostic facilities to put human empathy back in healthcare.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onBookClick}
              className="rounded-xl bg-white px-7 py-4 text-base font-bold text-[#084D57] hover:bg-cyan-50 transition-all shadow-lg active:scale-[0.98]"
            >
              Book Appointment
            </button>
            <a
              href="tel:07512321311"
              className="rounded-xl border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white hover:bg-white/15 transition-colors flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Phone className="h-4.5 w-4.5 text-red-400" />
              <span>Emergency Care</span>
            </a>
          </motion.div>

        </motion.div>

        {/* Right Composite Image & Float Cards */}
        <div className="lg:col-span-6 relative flex items-center justify-center mt-12 lg:mt-0 order-1 lg:order-2">

          {/* Main Visual Composition - Daylight, Doctor walking outside glass building */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-120 rounded-4xl overflow-hidden aspect-4/3 shadow-2xl border border-white/10 bg-slate-800"
          >
            <img
              src="/images/Hero2_enhanced.png"
              alt="ShriRam Hospital building"
              className="h-full w-full object-cover object-center scale-[1.01] hover:scale-103 transition-transform duration-1000 ease-out"
              loading="eager"
            />
            {/* Soft daylit ambient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Floating Stat Card 1: 24/7 Emergency */}
          <div className="floating-card absolute hidden sm:flex sm:-right-5 sm:top-[10%] z-10 items-center gap-4 bg-blue-50/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-blue-100/50">
            <div className="rounded-xl bg-red-50 p-3 text-red-500">
              <HeartPulse className="h-6 w-6 stroke-[1.8]" />
            </div>
            <div>
              <div className="text-sm sm:text-sm font-extrabold text-slate-900 font-display">24/7 Emergency</div>
              <div className="text-[10px] text-red-500 font-bold uppercase tracking-wider mt-0.5">Always Active</div>
            </div>
          </div>

          {/* Floating Stat Card 2: 15+ Years Experience */}
          <div className="floating-card absolute hidden sm:flex sm:-right-6.25 sm:top-[65%] z-10 items-center gap-4 bg-blue-50/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-blue-100/50">
            <div className="rounded-xl bg-blue-100/50 p-3 text-blue-600">
              <Stethoscope className="h-6 w-6 stroke-[1.8]" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-slate-900 font-display leading-tight">15+</div>
              <div className="text-[10px] text-blue-600 font-bold uppercase tracking-wider mt-0.5">Years Experience</div>
            </div>
          </div>

          {/* Floating Stat Card 3: 98% Success Rate */}
          <div className="floating-card absolute hidden sm:flex sm:-left-3.75 sm:bottom-[15%] z-10 items-center gap-4 bg-blue-50/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-blue-100/50">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Activity className="h-6 w-6 stroke-[1.8]" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-slate-900 font-display leading-tight">98%</div>
              <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-0.5">Success Rate</div>
            </div>
          </div>

        </div>
      </div>

      {/* Curved Wave Section Divider - Double Layer */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-15 md:h-25 translate-y-0.5" viewBox="0 0 1200 120" preserveAspectRatio="none">
          {/* Layer 1: Translucent offset wave */}
          <path d="M0,60 C400,130 800,-30 1200,70 L1200,120 L0,120 Z" className="fill-white/20"></path>
          {/* Layer 2: Solid foreground divider wave */}
          <path d="M0,80 C400,150 800,-10 1200,90 L1200,120 L0,120 Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};
