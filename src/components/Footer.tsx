import React from "react";
import { HeartPulse, ShieldAlert } from "lucide-react";

export const Footer: React.FC = () => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-slate-900">

          {/* Column 1: Logo & Info */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#"
              onClick={(e) => handleLinkClick(e, "#")}
              className="flex items-center gap-2 text-white"
            >
              <div className="rounded-xl bg-primary p-2 text-white">
                <HeartPulse className="h-6 w-6 stroke-2" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                ShriRam <span className="font-semibold text-slate-300">Hospital</span>
              </span>
            </a>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Providing premium medical services with generous space, top medical minds, and the highest international healthcare benchmarks.
            </p>


            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Twitter" className="rounded-lg bg-slate-900 p-2 text-slate-200 hover:text-white hover:bg-primary transition-all flex items-center justify-center border border-slate-800">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="rounded-lg bg-slate-900 p-2 text-slate-200 hover:text-white hover:bg-primary transition-all flex items-center justify-center border border-slate-800">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className="rounded-lg bg-slate-900 p-2 text-slate-200 hover:text-white hover:bg-primary transition-all flex items-center justify-center border border-slate-800">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="rounded-lg bg-slate-900 p-2 text-slate-200 hover:text-white hover:bg-primary transition-all flex items-center justify-center border border-slate-800">
                <svg className="h-4 w-4 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, "#about")}
                  className="hover:text-white transition-colors"
                >
                  About Hospital
                </a>
              </li>
              <li>
                <a
                  href="#journey"
                  onClick={(e) => handleLinkClick(e, "#journey")}
                  className="hover:text-white transition-colors"
                >
                  Patient Journey
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, "#faq")}
                  className="hover:text-white transition-colors"
                >
                  FAQ & Support
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  className="hover:text-white transition-colors"
                >
                  Contact Desk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Specialties
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, "#departments")}
                  className="hover:text-white transition-colors"
                >
                  Cardiology Clinic
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, "#departments")}
                  className="hover:text-white transition-colors"
                >
                  Neurological Care
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, "#departments")}
                  className="hover:text-white transition-colors"
                >
                  Pediatric Center
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, "#departments")}
                  className="hover:text-white transition-colors"
                >
                  Oncology Unit
                </a>
              </li>
              <li>
                <a
                  href="#departments"
                  onClick={(e) => handleLinkClick(e, "#departments")}
                  className="hover:text-white transition-colors"
                >
                  Robotic Surgery
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Emergency Contacts */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Clinical Support
            </h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold block uppercase tracking-wide">
                  Emergency Line
                </span>
                <a
                  href="tel:07512321311"
                  className="text-red-500 font-bold text-base hover:text-red-400 transition-colors flex items-center gap-1.5"
                >
                  <ShieldAlert className="h-4.5 w-4.5" />
                  <span>0751-2321311</span>
                </a>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold block uppercase tracking-wide">
                  General Desk
                </span>
                <span className="text-slate-300 font-semibold text-sm">
                  +91 94257 57270
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold block uppercase tracking-wide">
                  Address
                </span>
                <span className="text-slate-300 text-sm leading-relaxed block">
                  Shriram Colony, Chetakpuri, Vijaynagar, Gwalior, Madhya Pradesh 474002
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-300 font-semibold">
          <div className="order-2 md:order-1 text-center md:text-left">
            &copy; {new Date().getFullYear()} ShriRam Hospital. All rights reserved.
          </div>

          {/* Legal links */}
          <div className="flex gap-6 items-center order-1 md:order-2">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
