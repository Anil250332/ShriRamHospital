import React, { useState, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    name: "Eleanor Vance",
    treatment: "Cardiac Valve Surgery",
    rating: 5,
    text: "The cardiology team at ShriRam Hospital literally saved my life. From the emergency room reception to my post-surgery recovery guidelines, their clinical care was professional, warm, and outstanding.",
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    name: "Julian Foster",
    treatment: "Neurological Rehabilitation",
    rating: 5,
    text: "My neurological diagnosis was handled with absolute precision. Dr. Thorne took the time to explain every single detail of the treatment program, making me feel secure and confident throughout.",
  },
  {
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200",
    name: "Clara Barton",
    treatment: "Pediatric Care",
    rating: 5,
    text: "ShriRam Hospital Pediatrics treated my son with outstanding compassion. The specialized child-friendly spaces and friendly nursing staff removed all anxiety from his diagnostic scans and follow-up checks.",
  },
  {
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    name: "Aarav Sharma",
    treatment: "Orthopedics & Joint Replacement",
    rating: 5,
    text: "ShriRam Hospital's orthopedic care is unmatched. I got my knee replacement done here, and within weeks, I was back on my feet walking pain-free. The physical therapy staff was incredibly encouraging.",
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    name: "Meera Nair",
    treatment: "Oncology & Immunotherapy",
    rating: 5,
    text: "Undergoing oncology treatment is physically and emotionally exhausting. The compassionate doctors and advanced treatments at ShriRam Hospital gave me a second chance at life. I am eternally grateful.",
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = TESTIMONIALS.length - itemsPerView;

  useEffect(() => {
    const maxIdx = TESTIMONIALS.length - itemsPerView;
    if (activeIndex > maxIdx) {
      setActiveIndex(maxIdx);
    }
  }, [itemsPerView, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const getTranslateX = () => {
    if (itemsPerView === 3) {
      return `calc(-${activeIndex * 33.333}% - ${activeIndex * 10.67}px)`;
    }
    if (itemsPerView === 2) {
      return `calc(-${activeIndex * 50}% - ${activeIndex * 16}px)`;
    }
    return `calc(-${activeIndex * 100}% - ${activeIndex * 24}px)`;
  };

  return (
    <section id="testimonials" className="py-12.5 md:py-17.5 lg:py-22.5 bg-white bg-dot-pattern relative overflow-hidden border-b border-slate-100/60">
      {/* Decorative glows */}
      <div className="absolute top-0 left-1/4 -z-10 h-100 w-100 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-120 w-120 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-primary uppercase">
            PATIENT REVIEWS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Stories of Healing and Trust
          </h2>
          <p className="text-slate-500 text-base">
            Read direct feedback from patients who experienced our clinical care and recovery programs.
          </p>
        </div>

        {/* Testimonials Slider Wrapper */}
        <div className="relative max-w-7xl mx-auto px-4">
          {/* Viewport container */}
          <div className="overflow-hidden w-full py-4">
            <div
              className="flex gap-6 md:gap-8 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${getTranslateX()})` }}
            >
              {TESTIMONIALS.map((test, index) => (
                <div
                  key={index}
                  className="w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-21.33px)] shrink-0 bg-white border border-slate-100/80 p-8 rounded-4xl shadow-sm hover:shadow-[0_24px_50px_rgba(8,77,87,0.04)] hover:border-blue-100/50 transition-all duration-500 relative flex flex-col justify-between cursor-pointer"
                >
                  {/* Quote Icon Background */}
                  <div className="absolute top-8 right-8 text-slate-100">
                    <Quote className="h-10 w-10 stroke-2 fill-slate-50" />
                  </div>

                  <div className="space-y-6">
                    {/* Stars */}
                    <div className="flex items-center gap-1">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="h-4.5 w-4.5 fill-amber-400 stroke-amber-400" />
                      ))}
                    </div>

                    {/* Testimonial text */}
                    <p className="text-slate-600 text-sm leading-relaxed italic relative z-10">
                      "{test.text}"
                    </p>
                  </div>

                  {/* Patient Profile */}
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-100">
                    <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-200 border border-slate-100">
                      <img
                        src={test.image}
                        alt={test.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm">
                        {test.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {test.treatment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls Row */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={handlePrev}
              className="rounded-full p-3 bg-white border border-slate-100 shadow-md text-slate-600 hover:bg-primary hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
            </button>

            {/* Pagination Indicator Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.slice(0, maxIndex + 1).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === idx ? "w-8 bg-primary" : "w-2.5 bg-slate-200 hover:bg-slate-300"
                    }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="rounded-full p-3 bg-white border border-slate-100 shadow-md text-slate-600 hover:bg-primary hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
