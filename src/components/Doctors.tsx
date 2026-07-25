import React from "react";
import { GraduationCap, CalendarDays, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface DoctorsProps {
  onBookClick: () => void;
}

const DOCTORS = [
  {
    image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=300&h=400",
    name: "Dr. Sarah Jenkins",
    specialty: "Chief of Cardiology",
    experience: "15+ Years Experience",
    education: "Harvard Medical School",
    rating: "4.9",
  },
  {
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=400",
    name: "Dr. Robert Chen",
    specialty: "Senior Interventional Cardiologist",
    experience: "12+ Years Experience",
    education: "Johns Hopkins University",
    rating: "4.8",
  },
  {
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=400",
    name: "Dr. Evelyn Thorne",
    specialty: "Director of Neurology",
    experience: "18+ Years Experience",
    education: "Stanford School of Medicine",
    rating: "5.0",
  },
  {
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=400",
    name: "Dr. Marcus Sterling",
    specialty: "Head of Pediatrics",
    experience: "14+ Years Experience",
    education: "Yale School of Medicine",
    rating: "4.9",
  },
];

export const Doctors: React.FC<DoctorsProps> = ({ onBookClick }) => {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="doctors" className="py-20 md:py-25 lg:py-30 bg-slate-50/45 bg-grid-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 right-1/4 -z-10 h-120 w-120 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-100 w-100 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            OUR SPECIALISTS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Meet Our World-Class Doctors
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
            Consult with our panel of internationally trained, board-certified medical leaders.
          </p>
        </div>

        {/* Doctors Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {DOCTORS.map((doc, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative flex flex-col sm:flex-row bg-white border border-slate-100 rounded-3xl p-4 hover:shadow-[0_30px_60px_-15px_rgba(11,92,104,0.08)] hover:border-primary/20 transition-all duration-500 cursor-pointer"
            >
              {/* Doctor Image - Beautifully framed */}
              <div className="w-full sm:w-44 md:w-48 h-52 sm:h-auto  rounded-2xl overflow-hidden bg-slate-50 shrink-0 relative shadow-inner border border-slate-100/50">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top group-hover:scale-104 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Doctor Details */}
              <div className="p-4 sm:p-6 flex flex-col justify-between grow">
                <div className="space-y-4">
                  <div>
                    {/* Specialty Pill */}
                    <span className="inline-flex items-center text-[10px] font-extrabold tracking-wider text-primary uppercase bg-cyan-50 border border-cyan-100/30 px-2.5 py-1 rounded-lg mb-2.5">
                      {doc.specialty.includes("Chief") || doc.specialty.includes("Director") || doc.specialty.includes("Head") ? "Senior Leader" : "Specialist"}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-primary transition-colors tracking-tight">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-semibold text-slate-500 mt-0.5">
                      {doc.specialty}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                      <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover:text-primary group-hover:bg-cyan-50/50 transition-colors">
                        <GraduationCap className="h-4 w-4 stroke-[1.5]" />
                      </div>
                      <span>{doc.education}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                      <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover:text-primary group-hover:bg-cyan-50/50 transition-colors">
                        <CalendarDays className="h-4 w-4 stroke-[1.5]" />
                      </div>
                      <span>{doc.experience}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 sm:pt-4">
                  <button
                    onClick={onBookClick}
                    className="w-full sm:w-auto rounded-xl bg-slate-900 text-white hover:bg-primary border border-transparent px-5 py-3 text-xs font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-1.5 group/btn"
                  >
                    <span>Book Consultation</span>
                    <ArrowUpRight className="h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
