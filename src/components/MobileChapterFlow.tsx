import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { PacketGlyph, positionAlongPath, prepareStrokeDraw } from './svg/ReusableNodes';

gsap.registerPlugin(ScrollTrigger);

interface MobileChapterFlowProps {
  reducedMotion: boolean;
  onProgressChange: (progress: number, chapterIndex: number) => void;
  onRegisterNavigator: (jumpFn: (chapterIndex: number) => void) => void;
  onReplay: () => void;
}

export const MobileChapterFlow: React.FC<MobileChapterFlowProps> = ({
  reducedMotion,
  onProgressChange,
  onRegisterNavigator,
  onReplay,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const [accessMode, setAccessMode] = useState<'wifi' | 'cellular'>('wifi');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    onRegisterNavigator((idx: number) => {
      const target = sectionRefs.current[idx];
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });

    const ctx = gsap.context(() => {
      // Overall scroll progress tracker
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.min(7, Math.max(0, Math.floor(p * 8)));
          onProgressChange(p, idx);
        },
      });

      if (reducedMotion) return;

      // Per-chapter subtle SVG stroke draw + packet scrub on mobile
      sectionRefs.current.forEach((sec) => {
        if (!sec) return;
        const drawPaths = sec.querySelectorAll<SVGGeometryElement>('[data-mobile-draw="true"]');
        const packet = sec.querySelector<SVGGElement>('[data-mobile-packet="true"]');
        const packetPath = sec.querySelector<SVGPathElement>('[data-mobile-packet-path="true"]');

        drawPaths.forEach((el) => prepareStrokeDraw(el));

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            start: 'top 78%',
            end: 'center 32%',
            scrub: 0.6,
          },
        });

        if (drawPaths.length > 0) {
          tl.to(drawPaths, { strokeDashoffset: 0, duration: 1, stagger: 0.15 }, 0);
        }

        if (packet && packetPath) {
          const proxy = { t: 0 };
          tl.to(
            proxy,
            {
              t: 1,
              duration: 1.2,
              ease: 'none',
              onUpdate: () => positionAlongPath(packetPath, packet, proxy.t),
            },
            0.1
          );
        }
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, onProgressChange, onRegisterNavigator]);

  const isWifi = accessMode === 'wifi';

  return (
    <div ref={containerRef} className="w-full max-w-[960px] mx-auto px-5 sm:px-8 pb-24 space-y-20">
      {CHAPTERS.map((chapter, idx) => (
        <section
          key={chapter.id}
          id={chapter.id}
          ref={(el) => {
            sectionRefs.current[idx] = el;
          }}
          className="pt-16 border-t border-[#292929] space-y-6"
        >
          {/* Editorial Header */}
          <div className="space-y-3 max-w-[62ch]">
            <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-accent">
              {chapter.label}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#EAE8DF]">
              {chapter.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#898989] leading-relaxed">
              {chapter.supportingText}
            </p>
          </div>

          {/* Interactive Access Selector for Ch 02 */}
          {idx === 1 && (
            <div className="flex items-center gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#898989] mr-1">
                ACTIVE PATH:
              </span>
              <button
                type="button"
                onClick={() => setAccessMode('wifi')}
                className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  isWifi
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-[#292929] text-[#898989]'
                }`}
              >
                Wi-Fi
              </button>
              <button
                type="button"
                onClick={() => setAccessMode('cellular')}
                className={`px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  !isWifi
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-[#292929] text-[#898989]'
                }`}
              >
                Cellular
              </button>
            </div>
          )}

          {/* Vertical-friendly Chapter SVG Illustration */}
          <div className="w-full border border-[#292929] bg-[#0A0A0A] p-4 sm:p-6">
            {idx === 0 && (
              <svg viewBox="0 0 320 260" className="w-full h-auto max-h-[300px]" role="img" aria-label="Chapter 1 Smartphone tap">
                <line x1="20" y1="230" x2="300" y2="230" stroke="#292929" strokeWidth="1" />
                <rect x="115" y="48" width="90" height="168" rx="13" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                <rect x="122" y="60" width="76" height="144" rx="6" fill="none" stroke="#292929" strokeWidth="1" />
                <rect x="130" y="74" width="60" height="10" rx="2" fill="none" stroke="#292929" strokeWidth="0.9" />
                <text x="160" y="81" textAnchor="middle" fill="#898989" fontSize="5" className="font-mono-tech">example.com</text>
                <rect x="130" y="102" width="60" height="18" rx="2" fill="none" stroke="var(--accent)" strokeWidth="1" />
                <text x="160" y="113" textAnchor="middle" fill="var(--accent)" fontSize="5.5" className="font-mono-tech">TAP LINK</text>
                <circle cx="160" cy="111" r="18" fill="none" stroke="var(--accent)" strokeWidth="0.8" opacity="0.45" />
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 190 111 L 222 111 Q 230 111 230 103 L 230 26"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.3"
                />
                <g data-mobile-packet="true" transform="translate(190, 111)">
                  <PacketGlyph label="REQ" size={0.85} />
                </g>
              </svg>
            )}

            {idx === 1 && (
              <svg viewBox="0 0 320 270" className="w-full h-auto max-h-[310px]" role="img" aria-label="Chapter 2 Wi-Fi or Cellular access">
                {/* Smartphone top */}
                <rect x="130" y="16" width="60" height="72" rx="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                <text x="160" y="55" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">PHONE</text>

                {/* Two alternative branches: Wi-Fi left, Cellular right */}
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path={isWifi ? 'true' : undefined}
                  d="M 145 88 Q 90 120 82 152"
                  fill="none"
                  stroke={isWifi ? 'var(--accent)' : '#3E3E3E'}
                  strokeWidth={isWifi ? '1.4' : '1'}
                  strokeDasharray={isWifi ? undefined : '4 4'}
                />
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path={!isWifi ? 'true' : undefined}
                  d="M 175 88 Q 230 120 238 152"
                  fill="none"
                  stroke={!isWifi ? 'var(--accent)' : '#3E3E3E'}
                  strokeWidth={!isWifi ? '1.4' : '1'}
                  strokeDasharray={!isWifi ? undefined : '4 4'}
                />

                {/* Wi-Fi Router */}
                <rect x="52" y="152" width="60" height="24" rx="3" fill="#0A0A0A" stroke={isWifi ? 'var(--accent)' : '#898989'} strokeWidth="1.1" />
                <text x="82" y="167" textAnchor="middle" fill={isWifi ? 'var(--accent)' : '#898989'} fontSize="6.5" className="font-mono-tech">WI-FI</text>

                {/* Cellular Tower */}
                <path d="M 238 144 L 222 184 L 254 184 Z" fill="#0A0A0A" stroke={!isWifi ? 'var(--accent)' : '#898989'} strokeWidth="1.1" />
                <text x="238" y="198" textAnchor="middle" fill={!isWifi ? 'var(--accent)' : '#898989'} fontSize="6.5" className="font-mono-tech">CELLULAR</text>

                <text x="160" y="132" textAnchor="middle" fill="#898989" fontSize="6.5" className="font-mono-tech">OR</text>

                {/* Merge into local network */}
                <path d="M 82 176 Q 82 222 160 228" fill="none" stroke={isWifi ? 'var(--accent)' : '#3E3E3E'} strokeWidth="1.1" />
                <path d="M 238 184 Q 238 222 160 228" fill="none" stroke={!isWifi ? 'var(--accent)' : '#3E3E3E'} strokeWidth="1.1" />
                <circle cx="160" cy="228" r="6" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                <text x="160" y="250" textAnchor="middle" fill="#898989" fontSize="7" className="font-mono-tech">LOCAL NETWORK</text>

                <g data-mobile-packet="true" transform={isWifi ? 'translate(82, 152)' : 'translate(238, 152)'}>
                  <PacketGlyph size={0.8} />
                </g>
              </svg>
            )}

            {idx === 2 && (
              <svg viewBox="0 0 320 260" className="w-full h-auto max-h-[300px]" role="img" aria-label="Chapter 3 Gateway and ISP">
                <rect x="130" y="20" width="60" height="28" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="37" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">ROUTER</text>

                <rect x="120" y="90" width="80" height="30" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="108" textAnchor="middle" fill="var(--accent)" fontSize="6.5" className="font-mono-tech">DEFAULT GATEWAY</text>

                <rect x="52" y="152" width="216" height="82" rx="6" fill="none" stroke="#292929" strokeWidth="1" strokeDasharray="4 4" />
                <text x="160" y="166" textAnchor="middle" fill="#898989" fontSize="6.5" className="font-mono-tech">ISP ROUTING INFRASTRUCTURE</text>

                <circle cx="105" cy="196" r="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <circle cx="160" cy="196" r="8" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.2" />
                <circle cx="215" cy="196" r="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />

                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 160 48 L 160 90 M 160 120 L 105 196 L 160 196 L 215 196"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.3"
                />
                <g data-mobile-packet="true" transform="translate(160, 196)">
                  <PacketGlyph size={0.8} />
                </g>
              </svg>
            )}

            {idx === 3 && (
              <svg viewBox="0 0 320 270" className="w-full h-auto max-h-[310px]" role="img" aria-label="Chapter 4 DNS resolution">
                <rect x="95" y="16" width="130" height="28" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="33" textAnchor="middle" fill="var(--accent)" fontSize="7" className="font-mono-tech">DNS RESOLVER · example.com</text>

                {/* Cache hit shortcut */}
                <path
                  data-mobile-draw="true"
                  d="M 160 44 C 85 80, 85 165, 115 205"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.1"
                  strokeDasharray="3 3"
                />
                <text x="64" y="130" textAnchor="middle" fill="var(--accent)" fontSize="6" className="font-mono-tech">CACHE HIT</text>

                {/* Recursive hierarchy */}
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 160 44 L 228 84 L 228 134 L 228 184 L 160 214"
                  fill="none"
                  stroke="#898989"
                  strokeWidth="1.1"
                />
                <rect x="182" y="70" width="94" height="24" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1" />
                <text x="229" y="85" textAnchor="middle" fill="#EAE8DF" fontSize="6" className="font-mono-tech">ROOT DNS (.)</text>

                <rect x="182" y="116" width="94" height="24" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1" />
                <text x="229" y="131" textAnchor="middle" fill="#EAE8DF" fontSize="6" className="font-mono-tech">TLD DNS (.com)</text>

                <rect x="182" y="162" width="94" height="24" rx="2" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1" />
                <text x="229" y="177" textAnchor="middle" fill="var(--accent)" fontSize="6" className="font-mono-tech">AUTHORITATIVE</text>

                <rect x="85" y="216" width="150" height="32" rx="3" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.2" />
                <text x="160" y="236" textAnchor="middle" fill="var(--accent)" fontSize="8.5" className="font-mono-tech">203.0.113.10</text>

                <g data-mobile-packet="true" transform="translate(160, 214)">
                  <PacketGlyph size={0.8} />
                </g>
              </svg>
            )}

            {idx === 4 && (
              <svg viewBox="0 0 320 260" className="w-full h-auto max-h-[300px]" role="img" aria-label="Chapter 5 Internet backbone">
                <path d="M 60 36 L 260 95 L 95 165 L 250 225" fill="none" stroke="#292929" strokeWidth="1" />
                <path d="M 60 36 L 60 140 L 250 225" fill="none" stroke="#292929" strokeWidth="1" />
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 60 36 C 145 55, 195 85, 175 128 C 155 170, 120 195, 250 225"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                {[
                  { x: 60, y: 36, label: 'AS64501' },
                  { x: 175, y: 128, label: 'AS64502' },
                  { x: 250, y: 225, label: 'AS64503' },
                ].map((n) => (
                  <g key={n.label}>
                    <circle cx={n.x} cy={n.y} r="7" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                    <text x={n.x} y={n.y - 12} textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">{n.label}</text>
                  </g>
                ))}
                <text x="160" y="250" textAnchor="middle" fill="#898989" fontSize="6" className="font-mono-tech">FIBER OPTIC · DYNAMIC MULTI-PATH ROUTING</text>
                <g data-mobile-packet="true" transform="translate(175, 128)">
                  <PacketGlyph size={0.8} />
                </g>
              </svg>
            )}

            {idx === 5 && (
              <svg viewBox="0 0 320 260" className="w-full h-auto max-h-[300px]" role="img" aria-label="Chapter 6 Data Center">
                <rect x="24" y="20" width="272" height="218" rx="4" fill="none" stroke="#292929" strokeWidth="1" />
                <rect x="108" y="34" width="104" height="32" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="54" textAnchor="middle" fill="var(--accent)" fontSize="6.5" className="font-mono-tech">LOAD BALANCER</text>

                <rect x="108" y="102" width="104" height="44" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="127" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">APPLICATION SERVER</text>

                <rect x="108" y="180" width="104" height="42" rx="2" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.1" />
                <text x="160" y="204" textAnchor="middle" fill="var(--accent)" fontSize="6.5" className="font-mono-tech">DATABASE</text>

                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 160 66 L 160 102 M 160 146 L 160 180"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                />
                <g data-mobile-packet="true" transform="translate(160, 146)">
                  <PacketGlyph size={0.8} />
                </g>
              </svg>
            )}

            {idx === 6 && (
              <svg viewBox="0 0 320 260" className="w-full h-auto max-h-[300px]" role="img" aria-label="Chapter 7 Return Journey and Browser Render">
                <rect x="115" y="16" width="90" height="32" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <text x="160" y="35" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">200 OK · TLS</text>

                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 160 48 C 110 85, 210 105, 160 135"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />

                {/* Phone rendering */}
                <rect x="110" y="138" width="100" height="98" rx="10" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                <rect x="122" y="152" width="76" height="18" rx="2" fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeWidth="0.9" />
                <text x="160" y="164" textAnchor="middle" fill="#EAE8DF" fontSize="6" className="font-mono-tech">HTML · DOM</text>
                <rect x="122" y="176" width="76" height="18" rx="2" fill="none" stroke="#EAE8DF" strokeWidth="0.8" />
                <text x="160" y="188" textAnchor="middle" fill="#EAE8DF" fontSize="6" className="font-mono-tech">CSS · LAYOUT</text>
                <rect x="122" y="200" width="76" height="18" rx="2" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeWidth="0.9" />
                <text x="160" y="212" textAnchor="middle" fill="var(--accent)" fontSize="6" className="font-mono-tech">JS · RENDERED</text>

                <g data-mobile-packet="true" transform="translate(160, 135)">
                  <PacketGlyph label="200" size={0.75} />
                </g>
              </svg>
            )}

            {idx === 7 && (
              <svg viewBox="0 0 320 280" className="w-full h-auto max-h-[320px]" role="img" aria-label="Chapter 8 Complete End-to-End Network Topology">
                <path
                  data-mobile-draw="true"
                  data-mobile-packet-path="true"
                  d="M 160 28 L 160 72 L 160 116 L 160 160 L 160 204 L 160 248"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.4"
                />
                {[
                  { y: 28, label: '01 · SMARTPHONE' },
                  { y: 72, label: '02 · WI-FI / CELLULAR' },
                  { y: 116, label: '03 · GATEWAY & ISP' },
                  { y: 160, label: '04 · DNS (203.0.113.10)' },
                  { y: 204, label: '05 · FIBER BACKBONE' },
                  { y: 248, label: '06 · DATA CENTER' },
                ].map((node) => (
                  <g key={node.label}>
                    <rect x="65" y={node.y - 13} width="190" height="26" rx="3" fill="#0A0A0A" stroke="#292929" strokeWidth="1" />
                    <circle cx="80" cy={node.y} r="3" fill="var(--accent)" />
                    <text x="94" y={node.y + 3} fill="#EAE8DF" fontSize="7" className="font-mono-tech" letterSpacing="1">
                      {node.label}
                    </text>
                  </g>
                ))}
                <g data-mobile-packet="true" transform="translate(160, 138)">
                  <PacketGlyph size={0.75} />
                </g>
              </svg>
            )}
          </div>

          {/* Unboxed Monospace Technical Labels */}
          <div className="space-y-2 border-t border-[#292929] pt-3">
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EAE8DF]/80 leading-relaxed">
              {chapter.technicalLabels.join('  ·  ')}
            </p>
            {chapter.technicalNote && (
              <p className="font-mono-tech text-[11px] text-[#898989] leading-relaxed">
                {chapter.technicalNote}
              </p>
            )}
          </div>
        </section>
      ))}

      {/* Finale Statement & Replay Button */}
      <section className="pt-14 border-t border-[#292929] space-y-6">
        <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-accent">
          08 / THE CONNECTED WORLD
        </p>
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.08] text-[#EAE8DF]">
          THE INTERNET IS NOT INVISIBLE.
          <br />
          IT&apos;S JUST HAPPENING FASTER THAN YOU CAN SEE.
        </h2>
        <p className="text-base sm:text-lg text-[#898989]">
          Every tap is a journey through a world of connections.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-3 px-6 py-3 border border-accent text-[#0A0A0A] bg-accent hover:bg-[#EAE8DF] hover:border-[#EAE8DF] transition-colors font-mono-tech text-xs font-medium tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>EXPLORE THE JOURNEY AGAIN</span>
          </button>
        </div>
      </section>
    </div>
  );
};
