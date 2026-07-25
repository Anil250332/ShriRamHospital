import React from "react";
import { CheckCircle2, Award, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

interface AboutProps {
  onBookClick: () => void;
}

export const About: React.FC<AboutProps> = ({ onBookClick }) => {
  const points = [
    "Patient-centric treatment protocols tailored to individual needs.",
    "Fully integrated diagnostic labs featuring advanced, low-radiation imaging.",
    "Elite panel of board-certified specialists with international credentials.",
    "Seamless cashless insurance coordination with 30+ top networks.",
  ];

  return (
    <section id="about" className="py-12.5 md:py-17.5 lg:py-22.5 bg-slate-50/45 bg-grid-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 right-1/4 -z-10 h-100 w-100 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-120 w-120 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Doctor-Patient Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Visual background accents */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-50/70 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-50/70 rounded-3xl -z-10" />

            {/* Premium rounded image container */}
            <div className="rounded-3xl overflow-hidden aspect-4/3 sm:aspect-16/11 md:aspect-4/3 shadow-xl border border-slate-100 bg-slate-200">
              <img
                src="/images/about_doctor.png"
                alt="Doctor consulting patient in ShriRam Hospital"
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />
            </div>

            {/* Overlapping Info Card */}
            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-slate-100 max-w-65 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-50 p-2.5 text-blue-600">
                  <Award className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 leading-tight">Accredited Excellence</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Globally certified standards</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Copy & Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                ABOUT ShriRam Hospital
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Pioneering Medical Advancements with Human Compassion
              </h2>
            </div>

            <p className="text-slate-600 leading-relaxed text-base">
              For over two decades, ShriRam Hospital has stood as a beacon of high-end clinical care. We believe that true healing occurs at the intersection of state-of-the-art medical technology and genuine clinical empathy.
            </p>
            <p className="text-slate-600 leading-relaxed text-base">
              Our multidisciplinary approach connects top-tier clinical minds, ensuring that each patient receives comprehensive, research-backed care in a tranquil and restorative setting.
            </p>

            {/* Check points */}
            <ul className="space-y-3.5 pt-2">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-700">{point}</span>
                </li>
              ))}
            </ul>

            {/* Action buttons */}
            <div className="pt-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto rounded-xl bg-linear-to-r from-blue-600 to-primary hover:from-blue-700 hover:to-[#084952] px-6 py-3.5 text-sm font-semibold text-white hover:scale-[1.01] transition-all shadow-md shadow-blue-500/10 active:scale-[0.98] whitespace-nowrap text-center"
              >
                Learn More About Us
              </button>
              <div className="flex items-center gap-2 text-slate-600 justify-center sm:justify-start">
                <HeartHandshake className="h-5 w-5 text-blue-600 shrink-0" />
                <span className="text-sm font-semibold whitespace-nowrap">Your health is our pride</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
