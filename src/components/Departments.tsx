import React from "react";
import { Heart, Brain, Baby, Activity, ShieldAlert, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const DEPARTMENTS = [
  {
    icon: Heart,
    name: "Cardiology",
    description: "Advanced cardiac care, interventional cardiology, and heart failure management led by elite cardiologists.",
    color: "text-blue-600",
    bg: "bg-blue-50/70",
  },
  {
    icon: Brain,
    name: "Neurology",
    description: "Comprehensive diagnostics and advanced treatments for complex brain, spine, and nervous system conditions.",
    color: "text-purple-600",
    bg: "bg-purple-50/70",
  },
  {
    icon: Baby,
    name: "Pediatrics",
    description: "Specialized, compassionate clinical care for infants, children, and adolescents in a warm environment.",
    color: "text-emerald-600",
    bg: "bg-emerald-50/70",
  },
  {
    icon: Sparkles,
    name: "Oncology",
    description: "Personalized cancer care incorporating immunotherapy, chemotherapy, and advanced radiation therapy.",
    color: "text-rose-600",
    bg: "bg-rose-50/70",
  },
  {
    icon: Activity,
    name: "Orthopedics",
    description: "World-class joint replacements, sports medicine, and spinal care to restore mobility and strength.",
    color: "text-amber-600",
    bg: "bg-amber-50/70",
  },
  {
    icon: ShieldAlert,
    name: "Emergency Medicine",
    description: "Level-1 emergency facilities active 24/7 with rapid trauma response and cardiac resuscitation units.",
    color: "text-red-600",
    bg: "bg-red-50/70",
  },
];

export const Departments: React.FC = () => {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Helper to render high-end custom faint SVGs inside card backdrops
  const renderDeptBackdrop = (name: string) => {
    switch (name) {
      case "Cardiology":
        return (
          <svg className="absolute bottom-6 right-6 w-24 h-16 text-blue-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M 0,25 L 20,25 L 25,10 L 30,40 L 35,20 L 40,30 L 45,25 L 100,25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case "Neurology":
        return (
          <svg className="absolute bottom-6 right-6 w-20 h-20 text-purple-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="50" cy="50" r="8" />
            <circle cx="20" cy="30" r="5" />
            <circle cx="80" cy="30" r="5" />
            <circle cx="30" cy="75" r="5" />
            <circle cx="70" cy="75" r="5" />
            <path d="M 50,42 L 20,30 M 50,42 L 80,30 M 50,58 L 30,75 M 50,58 L 70,75" strokeDasharray="3,3" />
          </svg>
        );
      case "Pediatrics":
        return (
          <svg className="absolute bottom-6 right-6 w-20 h-20 text-emerald-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M 20,50 A 30,30 0 1,1 80,50 A 30,30 0 1,1 20,50 Z" />
            <circle cx="40" cy="45" r="3" fill="currentColor" />
            <circle cx="60" cy="45" r="3" fill="currentColor" />
            <path d="M 45,60 Q 50,65 55,60" strokeLinecap="round" />
          </svg>
        );
      case "Oncology":
        return (
          <svg className="absolute bottom-6 right-6 w-16 h-24 text-rose-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 60 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M 10,10 Q 30,50 50,90 M 50,10 Q 30,50 10,90" />
            <path d="M 15,20 L 45,20 M 20,35 L 40,35 M 20,65 L 40,65 M 15,80 L 45,80" strokeDasharray="2,2" />
          </svg>
        );
      case "Orthopedics":
        return (
          <svg className="absolute bottom-6 right-6 w-20 h-20 text-amber-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="40" y="10" width="20" height="80" rx="10" />
            <rect x="15" y="40" width="70" height="20" rx="10" />
          </svg>
        );
      case "Emergency Medicine":
        return (
          <svg className="absolute bottom-6 right-6 w-20 h-20 text-red-500/5 pointer-events-none transition-transform duration-500 group-hover:scale-110" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M 50,15 L 50,85 M 15,50 L 85,50" strokeLinecap="round" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="departments" className="py-12.5 md:py-15 lg:py-17.5 bg-slate-50/30 bg-dot-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Background visual element */}
      <div className="absolute top-0 left-1/4 -z-10 h-150 w-150 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-150 w-150 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            OUR SPECIALTIES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Comprehensive Clinical Departments
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
            Providing premium medical care across specialized fields with state-of-the-art infrastructure.
          </p>
        </div>

        {/* Departments Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {DEPARTMENTS.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group relative bg-white border border-slate-100/80 p-8 rounded-4xl shadow-sm hover:shadow-[0_24px_50px_rgba(8,77,87,0.06)] hover:border-blue-100 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Visual hover corner flare */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-50/50 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Micro-interactive Icon wrapper */}
                  <div className={`relative flex items-center justify-center w-14 h-14 rounded-2xl ${dept.bg} ${dept.color} mb-6 transition-all duration-500 group-hover:bg-primary group-hover:text-white shadow-sm border border-slate-100/50`}>
                    <Icon className="h-6 w-6 stroke-[1.5] transition-transform duration-500 group-hover:rotate-6" />
                    {/* Dashed outer expander ring */}
                    <div className="absolute inset-0 rounded-2xl border border-dashed border-current opacity-20 scale-110 group-hover:scale-120 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                  </div>

                  {/* Name */}
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {dept.name}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-relaxed max-w-[90%]">
                    {dept.description}
                  </p>
                </div>

                {/* Custom faint SVG shape background decoration */}
                {renderDeptBackdrop(dept.name)}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
