import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const FACILITIES = [
  {
    title: "Intensive Care Unit (ICU)",
    description: "Equipped with 10 critical care beds, real-time vitals tracking, and 24/7 dedicated nursing staff for emergency recovery.",
    image: "/images/facility_ccu.png",
    features: [
      "10 fully-equipped ICU beds",
      "24/7 dedicated nursing care",
      "Central telemetry & vitals tracking",
    ],
  },
  {
    title: "Diagnostics & Pathology Lab",
    description: "In-house diagnostic services providing fast, accurate results for blood panels, digital X-rays, and ultrasounds.",
    image: "/images/facility_mri.png",
    features: [
      "Digital X-ray & Ultrasound",
      "In-house pathology lab",
      "Fast, accurate diagnostic reports",
    ],
  },
  {
    title: "Modular Operation Theatres",
    description: "Clean, sterile modular surgical units optimized for orthopedic surgeries, joint replacements, and emergency procedures.",
    image: "/images/facility_surgery.png",
    features: [
      "Laminar airflow sterile rooms",
      "Orthopedic & general surgeries",
      "Advanced anesthesia workstations",
    ],
  },
];

export const Facilities: React.FC = () => {
  return (
    <section id="facilities" className="py-10 md:py-25 lg:py-30 bg-white bg-dot-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 -z-10 h-120 w-120 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-150 w-150 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            INFRASTRUCTURE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Advanced Medical Facilities
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
            Clean, modern clinical setups to handle routine consultations and critical emergency procedures.
          </p>
        </div>

        {/* Alternating Layouts */}
        <div className="space-y-24 lg:space-y-36">
          {FACILITIES.map((facility, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Image side - Clean rounded cover layout */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`lg:col-span-6 ${isEven ? "" : "lg:order-2"}`}
                >
                  <div className="rounded-3xl overflow-hidden aspect-[16/10] shadow-xl border border-slate-100/60 bg-slate-50">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover hover:scale-101 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                  </div>
                </motion.div>

                {/* Content side */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`lg:col-span-6 space-y-6 ${isEven ? "" : "lg:order-1"}`}
                >
                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                      {facility.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {facility.description}
                  </p>

                  {/* Bullet features list */}
                  <ul className="space-y-3 pt-4 border-t border-slate-100/80">
                    {facility.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                        <div className="rounded-full p-0.5 bg-cyan-50 text-primary shrink-0">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
