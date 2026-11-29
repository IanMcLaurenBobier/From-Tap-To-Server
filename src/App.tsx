/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DesktopDocumentaryStage } from './components/DesktopDocumentaryStage';
import { HeroSection } from './components/HeroSection';
import { MobileChapterFlow } from './components/MobileChapterFlow';
import { PersistentHUD } from './components/PersistentHUD';
import { ACCENT_COLORS, DEFAULT_ACCENT_ID } from './data/accents';

gsap.registerPlugin(ScrollTrigger);

const ACCENT_STORAGE_KEY = 'tap-to-server-accent';

export default function App() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [accentId, setAccentId] = useState<string>(() => {
    if (typeof window === 'undefined') return DEFAULT_ACCENT_ID;
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    return ACCENT_COLORS.some((c) => c.id === saved) && saved
      ? saved
      : DEFAULT_ACCENT_ID;
  });

  const [progress, setProgress] = useState<number>(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(-1);
  const navigatorRef = useRef<(index: number) => void>(() => {});

  // Sync selected accent color to CSS custom property --accent
  useEffect(() => {
    const selected =
      ACCENT_COLORS.find((c) => c.id === accentId) ?? ACCENT_COLORS[0];
    document.documentElement.style.setProperty('--accent', selected.hex);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, selected.id);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [accentId]);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMedia = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqMotion.matches);
    };

    syncMedia();
    mqDesktop.addEventListener('change', syncMedia);
    mqMotion.addEventListener('change', syncMedia);

    // Refresh ScrollTrigger once web fonts finish loading
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      mqDesktop.removeEventListener('change', syncMedia);
      mqMotion.removeEventListener('change', syncMedia);
    };
  }, []);

  // Keep hero introduction state accurate when scrolled above the documentary stage
  useEffect(() => {
    const handleTopCheck = () => {
      if (window.scrollY < window.innerHeight * 0.65) {
        setActiveChapterIndex(-1);
        setProgress(0);
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });
    return () => window.removeEventListener('scroll', handleTopCheck);
  }, []);

  const handleProgressChange = useCallback((nextProgress: number, nextChapterIndex: number) => {
    setProgress(nextProgress);
    if (window.scrollY >= window.innerHeight * 0.55) {
      setActiveChapterIndex(nextChapterIndex);
    }
  }, []);

  const handleRegisterNavigator = useCallback((jumpFn: (index: number) => void) => {
    navigatorRef.current = jumpFn;
  }, []);

  const handleJumpToChapter = useCallback((index: number) => {
    navigatorRef.current(index);
  }, []);

  const handleJumpToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleStartJourney = useCallback(() => {
    navigatorRef.current(0);
  }, []);

  const useDesktopPinnedStage = isDesktop && !reducedMotion;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EAE8DF]">
      <PersistentHUD
        activeChapterIndex={activeChapterIndex}
        progress={progress}
        activeAccentId={accentId}
        onSelectAccent={setAccentId}
        onJumpToChapter={handleJumpToChapter}
        onJumpToTop={handleJumpToTop}
      />

      <main>
        <HeroSection onStartJourney={handleStartJourney} />

        {useDesktopPinnedStage ? (
          <DesktopDocumentaryStage
            onProgressChange={handleProgressChange}
            onRegisterNavigator={handleRegisterNavigator}
            onReplay={handleJumpToTop}
          />
        ) : (
          <MobileChapterFlow
            reducedMotion={reducedMotion}
            onProgressChange={handleProgressChange}
            onRegisterNavigator={handleRegisterNavigator}
            onReplay={handleJumpToTop}
          />
        )}
      </main>
    </div>
  );
}
