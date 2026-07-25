import React from "react";
import { MapPin, Phone, Clock, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="pt-12.5 pb-24 md:pt-17.5 md:pb-32 lg:pt-22.5 lg:pb-36 bg-[radial-gradient(circle_at_75%_30%,#0B5C68_0%,#053e46_60%,#032c32_100%)] text-white relative overflow-hidden">
      {/* Decorative background grid and glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 right-12 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

          {/* Left Column: Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-between space-y-10"
          >
            <div className="space-y-4">
              <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
                CONTACT DETAILS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Connect With ShriRam Hospital
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Reach out to our clinical reception desks, request coordinates, or log an emergency response query.
              </p>
            </div>

            {/* List of details */}
            <div className="space-y-6 grow pt-4">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white/10 p-3 text-cyan-300 border border-white/10 shadow-md shrink-0 backdrop-blur-sm">
                  <MapPin className="h-5 w-5 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide">
                    Hospital Location
                  </h4>
                  <p className="text-slate-300 text-sm mt-1 leading-relaxed max-w-sm">
                    Shriram Colony, Chetakpuri, Vijaynagar, Gwalior, Madhya Pradesh 474002
                  </p>
                </div>
              </div>

              {/* Emergency Hotline */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-red-950/20 border border-red-800/30">
                <div className="rounded-xl bg-red-500 p-3 text-white shadow-md shadow-red-500/20 shrink-0">
                  <PhoneCall className="h-5 w-5 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-red-400 text-sm uppercase tracking-wide">
                    Emergency Trauma Line (24/7)
                  </h4>
                  <p className="text-white font-display font-bold text-lg mt-0.5">
                    0751-2321311
                  </p>
                </div>
              </div>

              {/* General Inquiries */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white/10 p-3 text-cyan-300 border border-white/10 shadow-md shrink-0 backdrop-blur-sm">
                  <Phone className="h-5 w-5 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide">
                    General Inquiries
                  </h4>
                  <p className="text-slate-300 text-sm mt-1">
                    +91 94257 57270 | info@shriramhospital.com
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white/10 p-3 text-cyan-300 border border-white/10 shadow-md shrink-0 backdrop-blur-sm">
                  <Clock className="h-5 w-5 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide">
                    Working Hours
                  </h4>
                  <p className="text-slate-300 text-sm mt-1 leading-relaxed">
                    Outpatient Desk: Mon - Sat (8:00 AM - 8:00 PM) <br />
                    Emergency Unit: 24/7 (Open Everyday)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Sleek Custom Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="rounded-4xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900 h-95 lg:h-full min-h-87.5 relative">
              <iframe
                title="ShriRam Hospital Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7908.8406709121155!2d78.1563822249063!3d26.199640159829084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c42c3c9b7d3b%3A0x901c893fdabc2d6b!2sSARAF%20HOSPITAL!5e1!3m2!1sen!2sin!4v1784910176954!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Curved Divider to Footer */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
        <svg className="relative block w-full h-16 md:h-24 translate-y-0.5" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,40 C300,130 900,-30 1200,40 L1200,120 L0,120 Z" className="fill-slate-950"></path>
        </svg>
      </div>
    </section>
  );
};
