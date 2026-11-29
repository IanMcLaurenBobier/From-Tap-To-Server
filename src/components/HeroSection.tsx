import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartJourney }) => {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 pb-16 px-5 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
    >
      {/* Subtle top spacer for rhythm */}
      <div className="pt-4 sm:pt-8">
        <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-[#898989]">
          INTERACTIVE NETWORKING DOCUMENTARY
        </p>
      </div>

      {/* Main Editorial Centerpiece */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-8">
        <div className="lg:col-span-7 space-y-6">
          <p className="font-mono-tech text-xs sm:text-sm tracking-[0.14em] uppercase text-accent">
            The invisible journey behind every connection.
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.025em] leading-[1.04] text-[#EAE8DF]">
            One tap.
            <br />
            An entire network awakens.
          </h1>

          <p className="text-base sm:text-lg text-[#898989] max-w-[56ch] leading-relaxed">
            Every time you tap a link on your phone, a quiet choreography of radio waves,
            gateways, directory lookups, fiber-optic light pulses, and distant servers unfolds
            in milliseconds. Scroll to travel alongside a single request—from glass screen to
            data center and back again.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onStartJourney}
              className="inline-flex items-center gap-3 px-5 py-2.5 border border-accent/60 text-[#EAE8DF] hover:border-accent hover:text-accent transition-colors font-mono-tech text-xs tracking-[0.16em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Begin the Journey</span>
              <ArrowDown className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            </button>

            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#898989] uppercase">
              8 CHAPTERS · SCROLL-DRIVEN
            </span>
          </div>
        </div>

        {/* Minimalist Technical Wireframe Preview */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <svg
            viewBox="0 0 380 340"
            className="w-full max-w-[360px] h-auto"
            role="img"
            aria-label="Minimalist schematic of a smartphone ready to transmit a data packet"
          >
            {/* Subtle coordinate crosshair */}
            <line x1="20" y1="280" x2="360" y2="280" stroke="#292929" strokeWidth="1" />
            <line x1="190" y1="20" x2="190" y2="320" stroke="#292929" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="190" cy="165" r="118" fill="none" stroke="#292929" strokeWidth="1" strokeDasharray="2 5" />

            {/* Minimalist smartphone outline */}
            <rect
              x="136"
              y="62"
              width="108"
              height="206"
              rx="16"
              fill="#0A0A0A"
              stroke="#EAE8DF"
              strokeWidth="1.25"
            />
            <rect
              x="144"
              y="76"
              width="92"
              height="178"
              rx="8"
              fill="none"
              stroke="#292929"
              strokeWidth="1"
            />
            {/* Speaker / camera notch */}
            <line x1="176" y1="69" x2="204" y2="69" stroke="#898989" strokeWidth="1.2" strokeLinecap="round" />

            {/* Subtle webpage wireframe inside phone */}
            <rect x="154" y="92" width="72" height="10" rx="2" fill="none" stroke="#292929" strokeWidth="1" />
            <line x1="154" y1="116" x2="220" y2="116" stroke="#898989" strokeWidth="1" />
            <line x1="154" y1="126" x2="206" y2="126" stroke="#292929" strokeWidth="1" />
            {/* Interactive link rectangle */}
            <rect x="154" y="144" width="72" height="22" rx="3" fill="none" stroke="var(--accent)" strokeWidth="1" />
            <line x1="164" y1="155" x2="216" y2="155" stroke="var(--accent)" strokeWidth="1" />

            {/* Tap target ring */}
            <circle cx="190" cy="155" r="18" fill="none" stroke="var(--accent)" strokeWidth="0.9" opacity="0.45" />
            <circle cx="190" cy="155" r="3" fill="var(--accent)" />

            {/* Labels */}
            <text x="190" y="302" textAnchor="middle" fill="#898989" fontSize="10" className="font-mono-tech" letterSpacing="2">
              CLIENT · STANDBY
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="flex items-center justify-between border-t border-[#292929] pt-5">
        <div className="flex items-center gap-4">
          <div className="h-7 w-[1px] bg-[#292929] relative overflow-hidden">
            <span className="block w-full h-3 bg-accent animate-scroll-cue" />
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#898989]">
            SCROLL TO TRACE THE PACKET
          </span>
        </div>

        <span className="hidden sm:inline font-mono-tech text-[11px] tracking-[0.16em] text-[#898989]">
          HOST · 203.0.113.10
        </span>
      </div>
    </section>
  );
};
