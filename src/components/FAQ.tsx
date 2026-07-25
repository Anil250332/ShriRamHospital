import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    question: "How do I book an appointment with a specialized doctor?",
    answer: "You can book an appointment online by clicking any 'Book Appointment' button on our page, or by calling our customer care desk directly. Our coordinator will consult with you and confirm a slot within 15 minutes.",
  },
  {
    question: "Do you support cashless claims for private medical insurance?",
    answer: "Yes, we offer full cashless treatment support. We coordinate directly with 30+ top local and international insurance companies. Just carry your insurance card and government ID during admission.",
  },
  {
    question: "What are the visiting hours for the inpatient general and private wards?",
    answer: "To ensure patients receive adequate rest, visiting hours are strictly restricted from 11:00 AM to 01:00 PM in the morning, and 05:00 PM to 07:00 PM in the evening. Only one visitor is allowed in the room at a time.",
  },
  {
    question: "How fast is your emergency trauma response?",
    answer: "Our level-1 trauma center is open 24/7. When an emergency is logged, our fully equipped ambulance departs immediately with critical care technicians. Standard response times range between 10-15 minutes.",
  },
  {
    question: "What medical documents should I bring for my first consultation?",
    answer: "Please bring your official national ID, prior physician referral letter (if applicable), and copies of recent laboratory or imaging reports (MRI, CT scans, blood test panels) so that our specialists can review them.",
  },
];

interface FAQItemProps {
  faq: typeof FAQS[0];
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border-b border-slate-100 py-4 sm:py-5">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 text-left focus:outline-none group cursor-pointer"
      >
        <span className="font-display font-bold text-slate-800 group-hover:text-primary transition-colors text-base md:text-lg">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-lg bg-slate-50 p-2 text-slate-400 group-hover:text-primary group-hover:bg-cyan-50/70 transition-colors shrink-0"
        >
          <ChevronDown className="h-5 w-5 stroke-[1.5]" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-slate-500 text-sm md:text-base leading-relaxed pt-3 pr-4 sm:pr-8">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-12.5 md:py-17.5 lg:py-22.5 bg-slate-50/45 bg-grid-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 right-1/4 -z-10 h-100 w-100 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 -z-10 h-120 w-120 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-3xl px-6">
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
         
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-base">
            Find answers to common clinical procedures, insurance claims, and ward visits.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="border-t border-slate-100">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
