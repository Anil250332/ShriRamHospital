import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { About } from "./components/About";
import { Departments } from "./components/Departments";
import { Doctors } from "./components/Doctors";
import { Facilities } from "./components/Facilities";
import { PatientJourney } from "./components/PatientJourney";
import { Testimonials } from "./components/Testimonials";
import { Insurance } from "./components/Insurance";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { AppointmentModal } from "./components/AppointmentModal";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Update ScrollTrigger on scroll
    lenis.on("scroll", ScrollTrigger.update);

    // Sync GSAP ticker with Lenis raf
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerUpdate);

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerUpdate);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 antialiased font-sans">
      <Navbar />
      <main>
        <Hero onBookClick={() => setIsModalOpen(true)} />
        <TrustStrip />
        <About onBookClick={() => setIsModalOpen(true)} />
        <Departments />
        <Doctors onBookClick={() => setIsModalOpen(true)} />
        <Facilities />
        <PatientJourney />
        <Testimonials />
        <Insurance />
        <FAQ />
        <Contact />
      </main>
      <Footer />

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;