import React from 'react';
import { ACCENT_COLORS } from '../data/accents';
import { CHAPTERS } from '../data/chapters';

interface PersistentHUDProps {
  activeChapterIndex: number; // -1 for Hero, 0..7 for Chapters
  progress: number; // 0..1 overall scroll progress
  activeAccentId: string;
  onSelectAccent: (id: string) => void;
  onJumpToChapter: (index: number) => void;
  onJumpToTop: () => void;
}

export const PersistentHUD: React.FC<PersistentHUDProps> = ({
  activeChapterIndex,
  progress,
  activeAccentId,
  onSelectAccent,
  onJumpToChapter,
  onJumpToTop,
}) => {
  const currentLabel =
    activeChapterIndex >= 0 && activeChapterIndex < CHAPTERS.length
      ? CHAPTERS[activeChapterIndex].label
      : '00 / INTRODUCTION';

  const clampedProgress = Math.max(0, Math.min(1, progress));
  const percentText = `${Math.round(clampedProgress * 100)
    .toString()
    .padStart(3, '0')}%`;

  return (
    <>
      {/* Top Bar — restrained 3-zone editorial header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-12 px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-8 bg-[#0A0A0A]/85 backdrop-blur-sm border-b border-[#292929]/70">
        <button
          type="button"
          onClick={onJumpToTop}
          className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#EAE8DF] hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          FROM TAP TO SERVER
        </button>

        {/* Chapter quick navigation on tablet/desktop */}
        <nav
          aria-label="Documentary chapters"
          className="hidden md:flex items-center gap-4 text-[11px] font-mono-tech tracking-[0.14em]"
        >
          {CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapterIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJumpToChapter(idx)}
                aria-current={isActive ? 'step' : undefined}
                title={chapter.label}
                className={`px-1 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? 'text-accent'
                    : 'text-[#898989] hover:text-[#EAE8DF]'
                }`}
              >
                {chapter.number}
              </button>
            );
          })}
        </nav>

        {/* Right Zone: 5-color Accent Picker + Progress % */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div
            role="group"
            aria-label="Accent color theme"
            className="flex items-center gap-1"
          >
            {ACCENT_COLORS.map((color) => {
              const selected = color.id === activeAccentId;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => onSelectAccent(color.id)}
                  aria-label={`Accent color: ${color.name}`}
                  aria-pressed={selected}
                  title={color.name}
                  className="p-1.5 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAE8DF]"
                >
                  <span
                    className={`block w-2.5 h-2.5 rounded-[2px] transition-transform duration-150 ${
                      selected
                        ? 'scale-110 ring-1 ring-[#EAE8DF] ring-offset-2 ring-offset-[#0A0A0A]'
                        : 'opacity-70 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#898989] whitespace-nowrap">
            {percentText}
          </span>
        </div>
      </header>

      {/* Bottom Progress Bar & Architectural Tick Ruler */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 h-10 px-4 sm:px-8 flex items-center justify-between gap-6 bg-[#0A0A0A]/90 backdrop-blur-sm border-t border-[#292929]/80 pointer-events-none"
        aria-hidden="true"
      >
        {/* Top razor progress line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#292929]">
          <div
            className="h-[1px] bg-accent origin-left transition-transform duration-75 will-change-transform"
            style={{ transform: `scaleX(${clampedProgress})` }}
          />
        </div>

        {/* Left compact indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#898989] truncate">
            {activeChapterIndex >= 0 ? 'PACKET TRACE ACTIVE' : 'SCROLL TO BEGIN'}
          </span>
        </div>

        {/* Right chapter label + architectural tick ruler */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#EAE8DF] whitespace-nowrap">
            {currentLabel}
          </span>

          {/* Tick ruler inspired by editorial telemetry */}
          <div className="hidden sm:flex items-center gap-[5px] relative h-3">
            {Array.from({ length: 25 }).map((_, i) => {
              const isMajor = i % 3 === 0;
              const tickPos = i / 24;
              const passed = clampedProgress >= tickPos - 0.01;
              return (
                <span
                  key={i}
                  className={`block w-[1px] transition-colors duration-150 ${
                    isMajor ? 'h-2.5' : 'h-1.5'
                  } ${passed ? 'bg-accent' : 'bg-[#292929]'}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
