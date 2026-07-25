import React from "react";

const PARTNERS = [
  { name: "AETNA GLOBAL" },
  { name: "BLUE CROSS" },
  { name: "CIGNA CARE" },
  { name: "ALLIANZ MED" },
  { name: "UNITED HEALTH" },
  { name: "METLIFE CARE" },
];

const renderPartnerLogo = (name: string) => {
  switch (name) {
    case "AETNA GLOBAL":
      return (
        <svg viewBox="0 0 120 30" className="h-6 w-auto text-[#78127c] fill-current">
          <text x="10" y="22" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="20" letterSpacing="-1">aetna</text>
        </svg>
      );
    case "BLUE CROSS":
      return (
        <svg viewBox="0 0 160 30" className="h-6.5 w-auto text-[#0054a6] fill-current flex items-center">
          <path d="M 2,5 L 14,0 L 26,5 L 26,15 C 26,22 14,28 14,28 C 14,28 2,22 2,15 Z" fill="#0054a6" />
          <path d="M 10,15 L 18,15 M 14,11 L 14,19" stroke="white" strokeWidth="3" strokeLinecap="square" />
          <text x="32" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="14" letterSpacing="0.5">Blue Cross</text>
        </svg>
      );
    case "CIGNA CARE":
      return (
        <svg viewBox="0 0 120 30" className="h-6.5 w-auto text-[#09829a] fill-current">
          <circle cx="15" cy="15" r="8" fill="#ff7f27" />
          <circle cx="15" cy="15" r="6" fill="#09829a" />
          <path d="M 12,12 Q 15,9 18,12 L 15,19 Z" fill="white" />
          <text x="30" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="15" fill="#09829a">Cigna</text>
        </svg>
      );
    case "ALLIANZ MED":
      return (
        <svg viewBox="0 0 130 30" className="h-6 w-auto text-[#003781] fill-current">
          <circle cx="15" cy="15" r="11" fill="none" stroke="#003781" strokeWidth="2" />
          <rect x="11" y="9" width="2" height="12" rx="0.5" fill="#003781" />
          <rect x="14" y="9" width="2" height="12" rx="0.5" fill="#003781" />
          <rect x="17" y="9" width="2" height="12" rx="0.5" fill="#003781" />
          <text x="32" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.5">Allianz</text>
        </svg>
      );
    case "UNITED HEALTH":
      return (
        <svg viewBox="0 0 180 30" className="h-6 w-auto text-[#002f6c] fill-current">
          <path d="M 5,5 L 20,5 L 20,15 A 7.5,7.5 0 0,1 5,15 Z" fill="none" stroke="#002f6c" strokeWidth="3.5" />
          <path d="M 12.5,5 L 12.5,15" stroke="#002f6c" strokeWidth="3" />
          <text x="28" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="13" letterSpacing="0">UnitedHealthcare</text>
        </svg>
      );
    case "METLIFE CARE":
      return (
        <svg viewBox="0 0 120 30" className="h-6 w-auto fill-current">
          <path d="M 0,22 L 6,10 L 12,22 M 12,22 L 18,10 L 24,22" stroke="#0090da" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 12,22 L 18,10" stroke="#a3d600" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <text x="30" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="15" fill="#002f6c">MetLife</text>
        </svg>
      );
    default:
      return null;
  }
};

export const Insurance: React.FC = () => {
  return (
    <section className="bg-white overflow-hidden py-12 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-8">
          <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">
            CASHLESS INSURANCE PARTNERS
          </p>
        </div>

        {/* Marquee Wrapper */}
        <div className="relative w-full overflow-hidden mask-gradient">
          {/* We repeat the array twice to ensure seamless looping */}
          <div className="flex gap-16 md:gap-24 w-max items-center animate-marquee py-2">
            {[...PARTNERS, ...PARTNERS].map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center cursor-pointer h-10 px-4"
              >
                {renderPartnerLogo(partner.name)}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Custom CSS mask to fade edges of marquee */}
      <style>{`
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  );
};
