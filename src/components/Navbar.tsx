import React, { useState, useEffect } from "react";
import { Menu, X, HeartPulse, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Departments", href: "#departments" },
  { name: "Doctors", href: "#doctors" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      // Toggle white/glass background transition
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current active section
      const scrollPosition = window.scrollY + 160; // Offset for triggers
      let currentSection = "";

      NAV_LINKS.forEach((link) => {
        if (link.href !== "#") {
          const element = document.querySelector(link.href);
          if (element) {
            const top = (element as HTMLElement).offsetTop;
            const height = (element as HTMLElement).offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              currentSection = link.href;
            }
          }
        }
      });

      // Clear if at top
      if (window.scrollY < 100) {
        currentSection = "";
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      // Offset for smooth scroll positioning around floating navbar
      const navbarOffset = 100;
      const elementPosition = (element as HTMLElement).offsetTop;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Floating Wrapper */}
      <div className="fixed top-4 left-0 right-0 z-40 px-6">
        <header
          className={`mx-auto max-w-300 w-full rounded-full border transition-all duration-500 ${
            isScrolled
              ? "bg-slate-50/95 backdrop-blur-md border-slate-200 py-3.5 px-6 shadow-lg shadow-slate-300/30"
              : "bg-white/10 backdrop-blur-md border-white/10 py-5 px-8 shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2 group"
            >
              <div
                className={`rounded-full p-2 transition-all duration-300 shadow-md ${
                  isScrolled
                    ? "bg-primary text-white shadow-primary/20 group-hover:scale-105"
                    : "bg-white text-primary shadow-white/5 group-hover:scale-105"
                }`}
              >
                <HeartPulse className="h-5 w-5 stroke-2" />
              </div>
              <span
                className={`font-display text-lg font-bold tracking-tight transition-colors duration-300 ${
                  isScrolled ? "text-slate-950" : "text-white"
                }`}
              >
                ShriRam{" "}
                <span
                  className={`font-medium transition-colors duration-300 ${
                    isScrolled ? "text-primary" : "text-cyan-200"
                  }`}
                >
                  Hospital
                </span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative text-[13px] font-semibold tracking-widest uppercase py-2.5 px-4 rounded-full transition-all duration-300 group ${
                      isActive
                        ? isScrolled
                          ? "text-primary"
                          : "text-white"
                        : isScrolled
                        ? "text-slate-700 hover:text-slate-950"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {/* Active pill background */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className={`absolute inset-0 rounded-full ${
                          isScrolled
                            ? "bg-primary/10 border border-primary/20"
                            : "bg-white/20 border border-white/25"
                        }`}
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                    {/* Hover underline — slides from left */}
                    <span
                      className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 ease-out w-0 group-hover:w-4/5 ${
                        isScrolled ? "bg-primary" : "bg-cyan-300"
                      } ${isActive ? "opacity-0" : "opacity-100"}`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 shadow-md hover:shadow-xl active:scale-[0.97] flex items-center gap-1.5 group ${
                  isScrolled
                    ? "bg-primary text-white hover:bg-primary/90 hover:shadow-primary/30"
                    : "bg-white text-primary hover:bg-cyan-50 hover:shadow-white/20"
                }`}
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`rounded-full p-2 md:hidden transition-all duration-200 border active:scale-95 ${
                isScrolled
                  ? "text-slate-600 hover:bg-slate-100 border-slate-100"
                  : "text-white hover:bg-white/15 border-white/20"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-6 top-26 z-30 bg-white/96 backdrop-blur-xl border border-slate-100/80 shadow-2xl shadow-slate-200/50 px-5 py-6 md:hidden flex flex-col gap-5 rounded-3xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 group ${
                      isActive
                        ? "bg-cyan-50 text-primary border-l-4 border-primary pl-3"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 border-l-4 border-transparent pl-3"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-all duration-200 ${
                        isActive
                          ? "text-primary opacity-100"
                          : "text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    />
                  </a>
                );
              })}
            </div>
            <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                className="rounded-full bg-primary py-3.5 text-center font-bold text-white hover:bg-primary/90 active:scale-[0.98] transition-all shadow-md hover:shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-1.5 group"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4.5 w-4.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
