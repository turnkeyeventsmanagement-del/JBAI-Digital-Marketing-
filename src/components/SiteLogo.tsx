import React from 'react';

interface SiteLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
}

export const SiteLogo: React.FC<SiteLogoProps> = ({ 
  className = "w-10 h-10", 
  size,
  showText = false 
}) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Precision Circular Emblem matching the user's JBAI DIGITAL logo */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_4px_12px_rgba(255,215,0,0.25)] select-none"
        style={size ? { width: size, height: size } : undefined}
      >
        <defs>
          {/* Radial cosmic background gradient */}
          <radialGradient id="bgNavyGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#0B1A42" />
            <stop offset="60%" stopColor="#07102A" />
            <stop offset="100%" stopColor="#030818" />
          </radialGradient>

          {/* Outer Gold Ring Metallic Gradient */}
          <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9DF7B" />
            <stop offset="25%" stopColor="#C99726" />
            <stop offset="50%" stopColor="#FFF2A8" />
            <stop offset="75%" stopColor="#B38018" />
            <stop offset="100%" stopColor="#F5D061" />
          </linearGradient>

          {/* Inner Gold Ring Gradient */}
          <linearGradient id="goldInner" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E5B942" />
            <stop offset="50%" stopColor="#FFF5B8" />
            <stop offset="100%" stopColor="#9C6B10" />
          </linearGradient>

          {/* Cyan / Electric Blue Lightning Gradient */}
          <linearGradient id="lightningCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#70F3FF" />
            <stop offset="40%" stopColor="#00D2FF" />
            <stop offset="80%" stopColor="#0072FF" />
            <stop offset="100%" stopColor="#0044B2" />
          </linearGradient>

          {/* Lightning Glow Filter */}
          <filter id="lightningGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Heavy Gold Ring */}
        <circle cx="200" cy="200" r="190" fill="url(#goldMetallic)" />
        <circle cx="200" cy="200" r="183" fill="#040817" />
        <circle cx="200" cy="200" r="179" fill="url(#goldInner)" />

        {/* Main Navy Cosmic Emblem Body */}
        <circle cx="200" cy="200" r="172" fill="url(#bgNavyGrad)" />

        {/* Subtle Stardust / Radial Glow */}
        <circle cx="200" cy="180" r="130" fill="#0D2561" opacity="0.35" />

        {/* ================= CENTER AI EMBLEM ================= */}
        {/* Central Golden Circuit Ring */}
        <circle 
          cx="195" 
          cy="165" 
          r="68" 
          stroke="url(#goldMetallic)" 
          strokeWidth="8" 
          fill="none" 
        />

        {/* Circuit Traces & Network Nodes */}
        <g stroke="url(#goldMetallic)" strokeWidth="4" strokeLinecap="round">
          {/* Top-right circuit node branch */}
          <line x1="210" y1="130" x2="245" y2="115" />
          <line x1="245" y1="115" x2="280" y2="115" />
          <line x1="245" y1="115" x2="270" y2="145" />

          {/* Bottom-left circuit lead */}
          <line x1="150" y1="195" x2="125" y2="215" strokeWidth="5" />
        </g>

        {/* Golden Network Dots */}
        <circle cx="210" cy="130" r="5" fill="url(#goldMetallic)" />
        <circle cx="245" cy="115" r="7" fill="url(#goldMetallic)" />
        <circle cx="280" cy="115" r="8" fill="url(#goldMetallic)" />
        <circle cx="270" cy="145" r="7" fill="url(#goldMetallic)" />
        <circle cx="125" cy="215" r="6" fill="url(#goldMetallic)" />

        {/* Stylized AI Letter Elements (Gold Backing) */}
        <path
          d="M215 140 L245 205 M275 140 L245 205 M225 185 L265 185"
          stroke="url(#goldMetallic)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="275" y1="150" x2="275" y2="205" stroke="url(#goldMetallic)" strokeWidth="8" strokeLinecap="round" />

        {/* Electric Cyan / Blue Lightning Bolt (Hero Symbol) */}
        <polygon
          points="200,75 145,170 185,170 155,245 240,145 195,145"
          fill="url(#lightningCyan)"
          stroke="#E5F9FF"
          strokeWidth="3.5"
          strokeLinejoin="round"
          filter="url(#lightningGlow)"
        />

        {/* Inner Highlight on Lightning */}
        <polygon
          points="196,88 155,162 186,162 165,225 224,152 192,152"
          fill="#FFFFFF"
          opacity="0.45"
        />

        {/* ================= BRAND TEXT ================= */}
        {/* Main Title: JBAI DIGITAL */}
        <text
          x="200"
          y="275"
          textAnchor="middle"
          fill="url(#goldMetallic)"
          fontFamily="'Poppins', 'Arial Black', sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="3"
        >
          JBAI DIGITAL
        </text>

        {/* Subtitle: ARTIFICIAL INTELLIGENCE SOLUTIONS */}
        <text
          x="200"
          y="298"
          textAnchor="middle"
          fill="url(#goldInner)"
          fontFamily="'Poppins', sans-serif"
          fontWeight="700"
          fontSize="13"
          letterSpacing="2"
        >
          ARTIFICIAL INTELLIGENCE
        </text>
        <text
          x="200"
          y="314"
          textAnchor="middle"
          fill="url(#goldInner)"
          fontFamily="'Poppins', sans-serif"
          fontWeight="700"
          fontSize="13"
          letterSpacing="2"
        >
          SOLUTIONS
        </text>

        {/* ================= BOTTOM JBAI GLOBE SEAL ================= */}
        <g transform="translate(168, 324) scale(0.65)">
          <circle cx="50" cy="50" r="46" fill="#060C1F" stroke="url(#goldMetallic)" strokeWidth="6" />
          <circle cx="50" cy="50" r="38" stroke="url(#goldInner)" strokeWidth="2" fill="none" />
          
          {/* Globe Lat/Long grid lines */}
          <ellipse cx="50" cy="50" rx="20" ry="36" stroke="url(#goldInner)" strokeWidth="2.5" fill="none" />
          <line x1="14" y1="50" x2="86" y2="50" stroke="url(#goldInner)" strokeWidth="2.5" />
          <line x1="20" y1="32" x2="80" y2="32" stroke="url(#goldInner)" strokeWidth="2" opacity="0.8" />
          <line x1="20" y1="68" x2="80" y2="68" stroke="url(#goldInner)" strokeWidth="2" opacity="0.8" />

          {/* Seal Text: JBAI */}
          <rect x="22" y="40" width="56" height="20" rx="4" fill="#040816" stroke="url(#goldMetallic)" strokeWidth="2" />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill="url(#goldMetallic)"
            fontFamily="'Poppins', sans-serif"
            fontWeight="900"
            fontSize="14"
            letterSpacing="1"
          >
            JBAI
          </text>
        </g>
      </svg>

      {/* Optional companion typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-base tracking-tight text-white font-mono">
              JBAI
            </span>
            <span className="font-bold text-base text-amber-400">
              DIGITAL
            </span>
          </div>
          <span className="text-[10px] tracking-wider uppercase text-slate-400 font-semibold -mt-0.5">
            AI Marketing & Tech Ops
          </span>
        </div>
      )}
    </div>
  );
};
