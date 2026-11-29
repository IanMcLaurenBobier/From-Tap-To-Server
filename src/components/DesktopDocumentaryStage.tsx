import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCcw } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { PacketGlyph, positionAlongPath, prepareStrokeDraw } from './svg/ReusableNodes';

gsap.registerPlugin(ScrollTrigger);

interface DesktopDocumentaryStageProps {
  onProgressChange: (progress: number, chapterIndex: number) => void;
  onRegisterNavigator: (jumpFn: (chapterIndex: number) => void) => void;
  onReplay: () => void;
}

export const DesktopDocumentaryStage: React.FC<DesktopDocumentaryStageProps> = ({
  onProgressChange,
  onRegisterNavigator,
  onReplay,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<SVGGElement>(null);
  const stageMaskRectRef = useRef<SVGRectElement>(null);

  // Interactive Chapter 02 branch state (Wi-Fi vs Cellular alternative paths)
  const [accessMode, setAccessMode] = useState<'wifi' | 'cellular'>('wifi');
  const accessModeRef = useRef<'wifi' | 'cellular'>('wifi');

  useEffect(() => {
    accessModeRef.current = accessMode;
    // If paused inside Chapter 02, update active packet position onto the selected branch
    const st = masterStRef.current;
    if (st && st.progress >= 0.12 && st.progress <= 0.25) {
      const targetPath =
        accessMode === 'wifi' ? wifiLinkRef.current : cellularLinkRef.current;
      positionAlongPath(targetPath, packetForwardRef.current, 0.65);
    }
  }, [accessMode]);

  // Chapter text block refs
  const textBlockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const finaleRef = useRef<HTMLDivElement>(null);

  // SVG element refs for timeline choreography
  const phoneGroupRef = useRef<SVGGElement>(null);
  const tapFingerRef = useRef<SVGGElement>(null);
  const tapPulse1Ref = useRef<SVGCircleElement>(null);
  const tapPulse2Ref = useRef<SVGCircleElement>(null);
  const ch1ExitLineRef = useRef<SVGPathElement>(null);

  // Ch 02
  const ch2GroupRef = useRef<SVGGElement>(null);
  const wifiWavesRef = useRef<SVGGElement>(null);
  const wifiLinkRef = useRef<SVGPathElement>(null);
  const cellularWavesRef = useRef<SVGGElement>(null);
  const cellularLinkRef = useRef<SVGPathElement>(null);
  const routerToLocalRef = useRef<SVGPathElement>(null);
  const cellToLocalRef = useRef<SVGPathElement>(null);

  // Ch 03
  const ch3GroupRef = useRef<SVGGElement>(null);
  const gatewayPathRef = useRef<SVGPathElement>(null);
  const ispMeshGroupRef = useRef<SVGGElement>(null);
  const ispActivePathRef = useRef<SVGPathElement>(null);

  // Ch 04
  const ch4GroupRef = useRef<SVGGElement>(null);
  const dnsQueryUpRef = useRef<SVGPathElement>(null);
  const dnsCacheArcRef = useRef<SVGPathElement>(null);
  const dnsRootPathRef = useRef<SVGPathElement>(null);
  const dnsTldPathRef = useRef<SVGPathElement>(null);
  const dnsAuthPathRef = useRef<SVGPathElement>(null);
  const dnsResultGroupRef = useRef<SVGGElement>(null);

  // Ch 05
  const ch5GroupRef = useRef<SVGGElement>(null);
  const backboneAltPathsRef = useRef<SVGGElement>(null);
  const backboneActivePathRef = useRef<SVGPathElement>(null);
  const traceroutePanelRef = useRef<SVGGElement>(null);

  // Ch 06
  const ch6GroupRef = useRef<SVGGElement>(null);
  const dcRacksRef = useRef<SVGGElement>(null);
  const dcLbToAppRef = useRef<SVGPathElement>(null);
  const dcAppToDbRef = useRef<SVGPathElement>(null);
  const dcDbToAppRef = useRef<SVGPathElement>(null);

  // Ch 07
  const ch7ReturnPathRef = useRef<SVGPathElement>(null);
  const ch7MetaRef = useRef<SVGGElement>(null);
  const phoneRenderGroupRef = useRef<SVGGElement>(null);
  const renderHtmlLayerRef = useRef<SVGRectElement>(null);
  const renderCssLayerRef = useRef<SVGRectElement>(null);
  const renderJsLayerRef = useRef<SVGRectElement>(null);

  // Ch 08
  const ch8PanoramaOverlayRef = useRef<SVGGElement>(null);

  // Packet glyphs
  const packetForwardRef = useRef<SVGGElement>(null);
  const packetDnsRef = useRef<SVGGElement>(null);
  const packetReturnRef = useRef<SVGGElement>(null);
  const packetAmbientARef = useRef<SVGGElement>(null);
  const packetAmbientBRef = useRef<SVGGElement>(null);

  const masterStRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const pinned = pinnedRef.current;
    if (!track || !pinned) return;

    const ctx = gsap.context(() => {
      // Prepare stroke-draw lengths
      const drawables: (SVGGeometryElement | null)[] = [
        ch1ExitLineRef.current,
        wifiLinkRef.current,
        cellularLinkRef.current,
        routerToLocalRef.current,
        cellToLocalRef.current,
        gatewayPathRef.current,
        ispActivePathRef.current,
        dnsQueryUpRef.current,
        dnsCacheArcRef.current,
        dnsRootPathRef.current,
        dnsTldPathRef.current,
        dnsAuthPathRef.current,
        backboneActivePathRef.current,
        dcLbToAppRef.current,
        dcAppToDbRef.current,
        dcDbToAppRef.current,
        ch7ReturnPathRef.current,
      ];
      drawables.forEach((el) => prepareStrokeDraw(el));

      // Initial camera state: zoomed into Smartphone (150, 515) -> screen (960, 410) at scale 1.80
      if (cameraRef.current) {
        gsap.set(cameraRef.current, {
          attr: { transform: 'translate(690, -517) scale(1.8)' },
        });
      }
      // Left-column safe mask active during Chapters 01-07 (hides x < 515)
      if (stageMaskRectRef.current) {
        gsap.set(stageMaskRectRef.current, { opacity: 0 });
      }

      // Initial visibility setup
      gsap.set(
        [
          ch2GroupRef.current,
          ch3GroupRef.current,
          ch4GroupRef.current,
          ch5GroupRef.current,
          ch6GroupRef.current,
          ch7MetaRef.current,
          ch8PanoramaOverlayRef.current,
          dnsResultGroupRef.current,
          traceroutePanelRef.current,
          dcRacksRef.current,
          phoneRenderGroupRef.current,
        ],
        { opacity: 0 }
      );

      gsap.set([packetForwardRef.current, packetDnsRef.current, packetReturnRef.current, packetAmbientARef.current, packetAmbientBRef.current], {
        opacity: 0,
      });

      gsap.set(textBlockRefs.current, { opacity: 0, y: 18, pointerEvents: 'none' });
      if (finaleRef.current) {
        gsap.set(finaleRef.current, { opacity: 0, y: 20, pointerEvents: 'none' });
      }

      // Smooth camera rig tween helper (interpolates tx, ty, scale cleanly)
      const camState = { tx: 690, ty: -517, s: 1.8 };
      const updateCamera = () => {
        if (cameraRef.current) {
          cameraRef.current.setAttribute(
            'transform',
            `translate(${camState.tx.toFixed(2)}, ${camState.ty.toFixed(2)}) scale(${camState.s.toFixed(4)})`
          );
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: 'power1.inOut' },
      });

      const showChapterText = (index: number, startTime: number, endTime: number, keepOpen = false) => {
        const el = textBlockRefs.current[index];
        if (!el) return;
        tl.fromTo(
          el,
          { opacity: 0, y: 18, pointerEvents: 'none' },
          { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1.4, ease: 'power2.out' },
          startTime
        );
        if (!keepOpen) {
          tl.to(
            el,
            { opacity: 0, y: -14, pointerEvents: 'none', duration: 1.2, ease: 'power2.in' },
            endTime - 1.2
          );
        }
      };

      // =========================================================================
      // CHAPTER 01 — THE ORIGIN (0 -> 10)
      // =========================================================================
      showChapterText(0, 0.2, 9.8);

      // Phone tap sequence
      tl.fromTo(
        tapFingerRef.current,
        { opacity: 0, y: -12, scale: 1.15, transformOrigin: 'center' },
        { opacity: 1, y: 0, scale: 1, duration: 1.5 },
        0.8
      );
      tl.to(tapFingerRef.current, { scale: 0.88, duration: 0.7 }, 2.3);
      tl.to(tapFingerRef.current, { scale: 1, opacity: 0, duration: 1.0 }, 3.1);

      // Circular contact ripples
      tl.fromTo(
        tapPulse1Ref.current,
        { attr: { r: 4 }, opacity: 0.9 },
        { attr: { r: 28 }, opacity: 0, duration: 2.0 },
        2.5
      );
      tl.fromTo(
        tapPulse2Ref.current,
        { attr: { r: 4 }, opacity: 0.65 },
        { attr: { r: 46 }, opacity: 0, duration: 2.4 },
        2.9
      );

      // Mint packet ignites at link and emerges out top of phone
      tl.to(packetForwardRef.current, { opacity: 1, duration: 0.4 }, 3.4);
      tl.to(ch1ExitLineRef.current, { strokeDashoffset: 0, duration: 2.8 }, 3.8);

      const ch1Travel = { t: 0 };
      tl.to(
        ch1Travel,
        {
          t: 1,
          duration: 3.4,
          ease: 'none',
          onUpdate: () => positionAlongPath(ch1ExitLineRef.current, packetForwardRef.current, ch1Travel.t),
        },
        3.8
      );

      // =========================================================================
      // CHAPTER 02 — THE CONNECTION (10 -> 20)
      // =========================================================================
      showChapterText(1, 10.2, 19.8);

      // Camera pulls back to frame Phone + Wi-Fi Router + Cellular Tower + Local Junction in right stage
      tl.to(
        camState,
        {
          tx: 541.1,
          ty: -316.3,
          s: 1.42,
          duration: 2.8,
          onUpdate: updateCamera,
        },
        9.4
      );

      tl.to(ch2GroupRef.current, { opacity: 1, duration: 1.5 }, 10.5);
      tl.fromTo(
        [wifiWavesRef.current, cellularWavesRef.current],
        { opacity: 0, scale: 0.8, transformOrigin: '150px 515px' },
        { opacity: 1, scale: 1, duration: 1.8 },
        11.2
      );
      tl.to(
        [wifiLinkRef.current, cellularLinkRef.current],
        { strokeDashoffset: 0, duration: 2.2 },
        11.8
      );
      tl.to(
        [routerToLocalRef.current, cellToLocalRef.current],
        { strokeDashoffset: 0, duration: 2.0 },
        14.2
      );

      // Packet travels phone -> selected access point -> local junction
      const ch2Seg1 = { t: 0 };
      tl.to(
        ch2Seg1,
        {
          t: 1,
          duration: 2.6,
          ease: 'none',
          onUpdate: () => {
            const p =
              accessModeRef.current === 'wifi' ? wifiLinkRef.current : cellularLinkRef.current;
            positionAlongPath(p, packetForwardRef.current, ch2Seg1.t);
          },
        },
        12.2
      );
      const ch2Seg2 = { t: 0 };
      tl.to(
        ch2Seg2,
        {
          t: 1,
          duration: 2.2,
          ease: 'none',
          onUpdate: () => {
            const p =
              accessModeRef.current === 'wifi' ? routerToLocalRef.current : cellToLocalRef.current;
            positionAlongPath(p, packetForwardRef.current, ch2Seg2.t);
          },
        },
        15.0
      );

      // =========================================================================
      // CHAPTER 03 — THE GATEWAY (20 -> 30)
      // =========================================================================
      showChapterText(2, 20.2, 29.8);

      // Camera pans right to Default Gateway + ISP Routing Mesh in right stage
      tl.to(
        camState,
        {
          tx: 152.7,
          ty: -275.25,
          s: 1.35,
          duration: 2.6,
          onUpdate: updateCamera,
        },
        19.4
      );

      tl.to(ch3GroupRef.current, { opacity: 1, duration: 1.4 }, 20.4);
      tl.to(gatewayPathRef.current, { strokeDashoffset: 0, duration: 2.2 }, 21.0);
      tl.to(ispMeshGroupRef.current, { opacity: 1, duration: 1.6 }, 22.5);
      tl.to(ispActivePathRef.current, { strokeDashoffset: 0, duration: 3.0 }, 23.6);

      const ch3Gate = { t: 0 };
      tl.to(
        ch3Gate,
        {
          t: 1,
          duration: 2.2,
          ease: 'none',
          onUpdate: () => positionAlongPath(gatewayPathRef.current, packetForwardRef.current, ch3Gate.t),
        },
        21.2
      );

      const ch3Isp = { t: 0 };
      tl.to(
        ch3Isp,
        {
          t: 1,
          duration: 3.4,
          ease: 'none',
          onUpdate: () => positionAlongPath(ispActivePathRef.current, packetForwardRef.current, ch3Isp.t),
        },
        24.0
      );

      // =========================================================================
      // CHAPTER 04 — FINDING THE ADDRESS (30 -> 40)
      // =========================================================================
      showChapterText(3, 30.2, 39.8);

      // Camera pans upward/right to DNS resolution hierarchy (fully visible in right stage)
      tl.to(
        camState,
        {
          tx: -106.25,
          ty: -125,
          s: 1.25,
          duration: 2.6,
          onUpdate: updateCamera,
        },
        29.4
      );

      tl.to(ch4GroupRef.current, { opacity: 1, duration: 1.4 }, 30.4);
      tl.to(dnsQueryUpRef.current, { strokeDashoffset: 0, duration: 1.8 }, 31.0);
      tl.to(packetDnsRef.current, { opacity: 1, duration: 0.3 }, 31.2);

      // Query travels up to DNS Resolver
      const ch4Up = { t: 0 };
      tl.to(
        ch4Up,
        {
          t: 1,
          duration: 1.8,
          ease: 'none',
          onUpdate: () => positionAlongPath(dnsQueryUpRef.current, packetDnsRef.current, ch4Up.t),
        },
        31.2
      );

      // Show Cache Hit shortcut briefly + Recursive Miss tree (Root -> TLD -> Authoritative)
      tl.to(dnsCacheArcRef.current, { strokeDashoffset: 0, duration: 1.4 }, 33.0);
      tl.to(dnsRootPathRef.current, { strokeDashoffset: 0, duration: 1.3 }, 34.2);
      tl.to(dnsTldPathRef.current, { strokeDashoffset: 0, duration: 1.3 }, 35.3);
      tl.to(dnsAuthPathRef.current, { strokeDashoffset: 0, duration: 1.3 }, 36.4);

      const ch4Root = { t: 0 };
      tl.to(
        ch4Root,
        {
          t: 1,
          duration: 1.3,
          ease: 'none',
          onUpdate: () => positionAlongPath(dnsRootPathRef.current, packetDnsRef.current, ch4Root.t),
        },
        34.3
      );
      const ch4Tld = { t: 0 };
      tl.to(
        ch4Tld,
        {
          t: 1,
          duration: 1.3,
          ease: 'none',
          onUpdate: () => positionAlongPath(dnsTldPathRef.current, packetDnsRef.current, ch4Tld.t),
        },
        35.4
      );
      const ch4Auth = { t: 0 };
      tl.to(
        ch4Auth,
        {
          t: 1,
          duration: 1.3,
          ease: 'none',
          onUpdate: () => positionAlongPath(dnsAuthPathRef.current, packetDnsRef.current, ch4Auth.t),
        },
        36.5
      );

      tl.to(dnsResultGroupRef.current, { opacity: 1, duration: 1.2 }, 37.6);
      tl.to(packetDnsRef.current, { opacity: 0, duration: 0.6 }, 38.6);

      // =========================================================================
      // CHAPTER 05 — THE JOURNEY (40 -> 50)
      // =========================================================================
      showChapterText(4, 40.2, 49.8);

      // Camera frames wide Internet Backbone topology in right stage
      tl.to(
        camState,
        {
          tx: -237.5,
          ty: -249.5,
          s: 1.3,
          duration: 2.6,
          onUpdate: updateCamera,
        },
        39.4
      );

      tl.to(ch5GroupRef.current, { opacity: 1, duration: 1.4 }, 40.4);
      tl.fromTo(backboneAltPathsRef.current, { opacity: 0 }, { opacity: 1, duration: 1.6 }, 41.0);
      tl.to(backboneActivePathRef.current, { strokeDashoffset: 0, duration: 4.5 }, 41.6);
      tl.to(traceroutePanelRef.current, { opacity: 1, duration: 1.5 }, 42.6);

      const ch5Backbone = { t: 0 };
      tl.to(
        ch5Backbone,
        {
          t: 1,
          duration: 5.2,
          ease: 'none',
          onUpdate: () =>
            positionAlongPath(backboneActivePathRef.current, packetForwardRef.current, ch5Backbone.t),
        },
        42.0
      );

      // =========================================================================
      // CHAPTER 06 — THE DESTINATION (50 -> 60)
      // =========================================================================
      showChapterText(5, 50.2, 59.8);

      // Camera zooms into Data Center wireframe infrastructure in right stage
      tl.to(
        camState,
        {
          tx: -882.04,
          ty: -332.4,
          s: 1.48,
          duration: 2.6,
          onUpdate: updateCamera,
        },
        49.4
      );

      tl.to(ch6GroupRef.current, { opacity: 1, duration: 1.3 }, 50.4);
      tl.to(dcRacksRef.current, { opacity: 1, duration: 1.8 }, 51.0);
      tl.to(dcLbToAppRef.current, { strokeDashoffset: 0, duration: 1.8 }, 52.0);
      tl.to(dcAppToDbRef.current, { strokeDashoffset: 0, duration: 1.8 }, 53.8);
      tl.to(dcDbToAppRef.current, { strokeDashoffset: 0, duration: 1.8 }, 55.6);

      const ch6Lb = { t: 0 };
      tl.to(
        ch6Lb,
        {
          t: 1,
          duration: 1.8,
          ease: 'none',
          onUpdate: () => positionAlongPath(dcLbToAppRef.current, packetForwardRef.current, ch6Lb.t),
        },
        52.2
      );

      const ch6Db = { t: 0 };
      tl.to(
        ch6Db,
        {
          t: 1,
          duration: 1.8,
          ease: 'none',
          onUpdate: () => positionAlongPath(dcAppToDbRef.current, packetForwardRef.current, ch6Db.t),
        },
        54.0
      );

      const ch6DbBack = { t: 0 };
      tl.to(
        ch6DbBack,
        {
          t: 1,
          duration: 1.8,
          ease: 'none',
          onUpdate: () => positionAlongPath(dcDbToAppRef.current, packetForwardRef.current, ch6DbBack.t),
        },
        56.0
      );
      tl.to(packetForwardRef.current, { opacity: 0, duration: 0.4 }, 58.2);

      // =========================================================================
      // CHAPTER 07 — THE RESPONSE (60 -> 70)
      // =========================================================================
      showChapterText(6, 60.2, 69.8);

      // Camera frames full return path inside right stage (575..1420)
      tl.to(
        camState,
        {
          tx: 510,
          ty: 60,
          s: 0.66,
          duration: 2.2,
          onUpdate: updateCamera,
        },
        59.4
      );

      tl.to(ch7MetaRef.current, { opacity: 1, duration: 1.2 }, 60.4);
      tl.to(ch7ReturnPathRef.current, { strokeDashoffset: 0, duration: 4.0 }, 60.8);
      tl.to(packetReturnRef.current, { opacity: 1, duration: 0.3 }, 61.0);

      const ch7Return = { t: 0 };
      tl.to(
        ch7Return,
        {
          t: 1,
          duration: 4.5,
          ease: 'none',
          onUpdate: () => positionAlongPath(ch7ReturnPathRef.current, packetReturnRef.current, ch7Return.t),
        },
        61.0
      );

      // Zoom back into smartphone in right stage as HTML/CSS/JS layers render the page
      tl.to(
        camState,
        {
          tx: 690,
          ty: -517,
          s: 1.8,
          duration: 2.2,
          onUpdate: updateCamera,
        },
        64.8
      );

      tl.to(packetReturnRef.current, { opacity: 0, duration: 0.5 }, 65.8);
      tl.to(phoneRenderGroupRef.current, { opacity: 1, duration: 0.8 }, 66.0);
      tl.fromTo(
        renderHtmlLayerRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.8 },
        66.4
      );
      tl.fromTo(
        renderCssLayerRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.8 },
        67.2
      );
      tl.fromTo(
        renderJsLayerRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.8 },
        68.0
      );

      // =========================================================================
      // CHAPTER 08 — THE BIG PICTURE & FINALE (70 -> 80)
      // =========================================================================
      tl.to(ch7MetaRef.current, { opacity: 0, duration: 1.0 }, 69.0);
      showChapterText(7, 70.2, 74.8);

      // Pull all the way out to panoramic topology and open the left-column mask!
      tl.to(
        stageMaskRectRef.current,
        { opacity: 1, duration: 1.8, ease: 'power1.out' },
        69.8
      );
      tl.to(
        camState,
        {
          tx: 30,
          ty: 60,
          s: 0.96,
          duration: 3.2,
          onUpdate: updateCamera,
        },
        69.5
      );

      tl.to(ch8PanoramaOverlayRef.current, { opacity: 1, duration: 1.6 }, 71.0);
      tl.to([packetAmbientARef.current, packetAmbientBRef.current], { opacity: 1, duration: 0.8 }, 71.8);

      const ambA = { t: 0 };
      tl.to(
        ambA,
        {
          t: 1,
          duration: 7.5,
          ease: 'none',
          onUpdate: () => positionAlongPath(backboneActivePathRef.current, packetAmbientARef.current, ambA.t),
        },
        72.0
      );

      const ambB = { t: 0 };
      tl.to(
        ambB,
        {
          t: 1,
          duration: 7.5,
          ease: 'none',
          onUpdate: () => positionAlongPath(ch7ReturnPathRef.current, packetAmbientBRef.current, ambB.t),
        },
        72.0
      );

      // Final documentary statement & Replay CTA
      if (finaleRef.current) {
        tl.to(
          finaleRef.current,
          { opacity: 1, y: 0, pointerEvents: 'auto', duration: 1.8, ease: 'power2.out' },
          75.2
        );
      }

      // Master ScrollTrigger binding
      const st = ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        pin: pinned,
        scrub: 0.75,
        animation: tl,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const chapterIdx = Math.min(7, Math.max(0, Math.floor(p * 8)));
          onProgressChange(p, chapterIdx);
        },
      });

      masterStRef.current = st;
    }, track);

    // Register smooth chapter jump handler
    onRegisterNavigator((chapterIndex: number) => {
      const st = masterStRef.current;
      if (!st) return;
      const targetProgress = Math.min(0.95, Math.max(0.02, (chapterIndex * 10 + 4.8) / 80));
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });

    return () => {
      masterStRef.current = null;
      ctx.revert();
    };
  }, [onProgressChange, onRegisterNavigator]);

  const isWifi = accessMode === 'wifi';

  return (
    <div
      ref={trackRef}
      id="documentary-track"
      className="relative w-full"
      style={{ height: '1400vh' }}
    >
      {/* Hidden semantic anchors for accessibility / landmarks */}
      <div className="sr-only">
        {CHAPTERS.map((ch) => (
          <section key={ch.id} id={ch.id}>
            <h2>{ch.label}</h2>
            <h3>{ch.headline}</h3>
            <p>{ch.supportingText}</p>
          </section>
        ))}
      </div>

      {/* Pinned 100vh Visual Stage */}
      <div
        ref={pinnedRef}
        className="relative w-full h-[100vh] overflow-hidden bg-[#0A0A0A]"
      >
        {/* Full-Stage SVG Coordinate Space (xMidYMid meet prevents edge clipping) */}
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 w-full h-full select-none"
          aria-label="Interactive network topology visualization"
        >
          <defs>
            <filter id="mintGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Horizontal safe-zone mask: shields left editorial column in Ch 01-07, opens cleanly in Ch 08 */}
            <linearGradient id="stageSafeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="black" />
              <stop offset="36%" stopColor="black" />
              <stop offset="41%" stopColor="white" />
              <stop offset="100%" stopColor="white" />
            </linearGradient>
            <mask id="stageSafeMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="800">
              <rect x="0" y="0" width="1440" height="800" fill="url(#stageSafeGrad)" />
              <rect ref={stageMaskRectRef} x="0" y="0" width="1440" height="800" fill="white" opacity="0" />
            </mask>
          </defs>

          {/* Subtle architectural horizon baseline across stage */}
          <line x1="0" y1="680" x2="1440" y2="680" stroke="#1C1C1C" strokeWidth="1" />

          {/* WORLD CAMERA RIG — masked during Ch 01-07 so left-drifting nodes never collide with text */}
          <g mask="url(#stageSafeMask)">
          <g ref={cameraRef}>
            {/* Continuous World Horizon Baseline */}
            <line x1="40" y1="648" x2="1400" y2="648" stroke="#292929" strokeWidth="1" />

            {/* =================================================================
                NODE 01: SMARTPHONE (x: 102..198, y: 420..610, center: 150, 515)
                ================================================================= */}
            <g ref={phoneGroupRef}>
              {/* Outer chassis */}
              <rect
                x="104"
                y="420"
                width="92"
                height="186"
                rx="14"
                fill="#0A0A0A"
                stroke="#EAE8DF"
                strokeWidth="1.25"
              />
              {/* Inner display bezel */}
              <rect
                x="111"
                y="432"
                width="78"
                height="160"
                rx="7"
                fill="#0A0A0A"
                stroke="#292929"
                strokeWidth="1"
              />
              {/* Top speaker line */}
              <line x1="138" y1="426" x2="162" y2="426" stroke="#898989" strokeWidth="1" strokeLinecap="round" />

              {/* Browser Address Bar */}
              <rect x="117" y="440" width="66" height="11" rx="2" fill="none" stroke="#292929" strokeWidth="0.9" />
              <text x="150" y="448" textAnchor="middle" fill="#898989" fontSize="5.5" className="font-mono-tech">
                example.com
              </text>

              {/* Initial article stub & tapped link */}
              <line x1="119" y1="464" x2="174" y2="464" stroke="#898989" strokeWidth="1" />
              <line x1="119" y1="472" x2="162" y2="472" stroke="#292929" strokeWidth="1" />
              <rect x="119" y="484" width="62" height="18" rx="2.5" fill="none" stroke="var(--accent)" strokeWidth="1" />
              <text x="150" y="495.5" textAnchor="middle" fill="var(--accent)" fontSize="5.5" className="font-mono-tech">
                READ ARTICLE
              </text>

              {/* Tap finger/touch indicator */}
              <g ref={tapFingerRef} transform="translate(150, 493)">
                <circle r="10" fill="#EAE8DF" opacity="0.12" />
                <circle r="5" fill="none" stroke="#EAE8DF" strokeWidth="1.1" />
                <circle r="1.8" fill="var(--accent)" />
              </g>
              <circle
                ref={tapPulse1Ref}
                cx="150"
                cy="493"
                r="4"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1"
                opacity="0"
              />
              <circle
                ref={tapPulse2Ref}
                cx="150"
                cy="493"
                r="4"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="0.7"
                opacity="0"
              />

              {/* Chapter 07 Rendered Webpage Layers inside Phone Screen */}
              <g ref={phoneRenderGroupRef}>
                <rect
                  ref={renderHtmlLayerRef}
                  x="117"
                  y="510"
                  width="66"
                  height="22"
                  rx="2"
                  fill="var(--accent)"
                  fillOpacity="0.08"
                  stroke="var(--accent)"
                  strokeWidth="0.8"
                />
                <text x="122" y="519" fill="#EAE8DF" fontSize="5" className="font-mono-tech">
                  HTML · DOM
                </text>
                <rect
                  ref={renderCssLayerRef}
                  x="117"
                  y="536"
                  width="66"
                  height="22"
                  rx="2"
                  fill="#EAE8DF"
                  fillOpacity="0.06"
                  stroke="#EAE8DF"
                  strokeWidth="0.8"
                />
                <text x="122" y="545" fill="#EAE8DF" fontSize="5" className="font-mono-tech">
                  CSS · LAYOUT
                </text>
                <rect
                  ref={renderJsLayerRef}
                  x="117"
                  y="562"
                  width="66"
                  height="22"
                  rx="2"
                  fill="var(--accent)"
                  fillOpacity="0.12"
                  stroke="var(--accent)"
                  strokeWidth="0.9"
                />
                <text x="122" y="571" fill="var(--accent)" fontSize="5" className="font-mono-tech">
                  JS · READY
                </text>
              </g>

              {/* Ch 01 Exit Signal Path: exits cleanly below READ ARTICLE to right phone edge (196, 515) */}
              <path
                ref={ch1ExitLineRef}
                d="M 150 502 L 150 510 Q 150 515 156 515 L 196 515"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.25"
              />

              <text x="150" y="630" textAnchor="middle" fill="#898989" fontSize="8" className="font-mono-tech" letterSpacing="1.6">
                USER DEVICE
              </text>
            </g>

            {/* =================================================================
                NODE 02: ACCESS NETWORK (WI-FI vs CELLULAR ALTERNATIVE PATHS)
                ================================================================= */}
            <g ref={ch2GroupRef}>
              {/* Radio waves radiating from smartphone emitter (196, 515) */}
              <g ref={wifiWavesRef}>
                <path d="M 206 492 A 18 18 0 0 1 206 512" fill="none" stroke={isWifi ? 'var(--accent)' : '#525252'} strokeWidth="1" opacity="0.7" />
                <path d="M 215 485 A 28 28 0 0 1 215 519" fill="none" stroke={isWifi ? 'var(--accent)' : '#525252'} strokeWidth="0.9" opacity="0.45" />
              </g>
              <g ref={cellularWavesRef}>
                <path d="M 206 518 A 18 18 0 0 1 206 538" fill="none" stroke={!isWifi ? 'var(--accent)' : '#525252'} strokeWidth="1" opacity="0.7" />
                <path d="M 215 511 A 28 28 0 0 1 215 545" fill="none" stroke={!isWifi ? 'var(--accent)' : '#525252'} strokeWidth="0.9" opacity="0.45" />
              </g>

              {/* Alternative Path 1: Phone (196, 515) -> Wi-Fi Router */}
              <path
                ref={wifiLinkRef}
                d="M 196 515 C 236 515, 250 446, 306 446"
                fill="none"
                stroke={isWifi ? 'var(--accent)' : '#3E3E3E'}
                strokeWidth={isWifi ? '1.4' : '1'}
                strokeDasharray={isWifi ? undefined : '4 4'}
              />

              {/* Alternative Path 2: Phone (196, 515) -> Cellular Base Station */}
              <path
                ref={cellularLinkRef}
                d="M 196 515 C 236 515, 250 584, 308 584"
                fill="none"
                stroke={!isWifi ? 'var(--accent)' : '#3E3E3E'}
                strokeWidth={!isWifi ? '1.4' : '1'}
                strokeDasharray={!isWifi ? undefined : '4 4'}
              />

              {/* Wi-Fi Router Node (clickable to switch path) */}
              <g
                onClick={() => setAccessMode('wifi')}
                className="cursor-pointer"
                role="button"
                aria-label="Select Wi-Fi access path"
              >
                <rect
                  x="306"
                  y="436"
                  width="48"
                  height="20"
                  rx="3"
                  fill="#0A0A0A"
                  stroke={isWifi ? 'var(--accent)' : '#898989'}
                  strokeWidth="1.2"
                />
                {/* Router antennas */}
                <line x1="316" y1="436" x2="314" y2="416" stroke={isWifi ? 'var(--accent)' : '#898989'} strokeWidth="1.1" />
                <line x1="344" y1="436" x2="346" y2="416" stroke={isWifi ? 'var(--accent)' : '#898989'} strokeWidth="1.1" />
                <circle cx="320" cy="446" r="1.5" fill={isWifi ? 'var(--accent)' : '#525252'} />
                <circle cx="327" cy="446" r="1.5" fill={isWifi ? 'var(--accent)' : '#525252'} />
                <text
                  x="330"
                  y="408"
                  textAnchor="middle"
                  fill={isWifi ? 'var(--accent)' : '#898989'}
                  fontSize="7.5"
                  className="font-mono-tech"
                  letterSpacing="1.2"
                >
                  WI-FI ROUTER
                </text>
              </g>

              {/* Cellular Base Station Node (clickable alternative) */}
              <g
                onClick={() => setAccessMode('cellular')}
                className="cursor-pointer"
                role="button"
                aria-label="Select Cellular access path"
              >
                {/* Lattice mast */}
                <path
                  d="M 330 554 L 316 612 L 344 612 Z"
                  fill="#0A0A0A"
                  stroke={!isWifi ? 'var(--accent)' : '#666666'}
                  strokeWidth="1.1"
                />
                <line x1="322" y1="588" x2="338" y2="588" stroke={!isWifi ? 'var(--accent)' : '#444444'} strokeWidth="0.9" />
                <circle cx="330" cy="550" r="3" fill={!isWifi ? 'var(--accent)' : '#666666'} />
                <text
                  x="330"
                  y="630"
                  textAnchor="middle"
                  fill={!isWifi ? 'var(--accent)' : '#898989'}
                  fontSize="7.5"
                  className="font-mono-tech"
                  letterSpacing="1.2"
                >
                  CELL TOWER
                </text>
              </g>

              {/* Junction OR Indicator */}
              <text x="260" y="518" textAnchor="middle" fill="#898989" fontSize="7" className="font-mono-tech" letterSpacing="1.5">
                OR
              </text>

              {/* Router / Cell -> Local Network Junction (440, 515) */}
              <path
                ref={routerToLocalRef}
                d="M 354 446 C 398 446, 400 515, 440 515"
                fill="none"
                stroke={isWifi ? 'var(--accent)' : '#3E3E3E'}
                strokeWidth={isWifi ? '1.3' : '0.9'}
              />
              <path
                ref={cellToLocalRef}
                d="M 344 584 C 398 584, 400 515, 440 515"
                fill="none"
                stroke={!isWifi ? 'var(--accent)' : '#3E3E3E'}
                strokeWidth={!isWifi ? '1.3' : '0.9'}
              />

              {/* Local Network Junction Node */}
              <circle cx="440" cy="515" r="7" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
              <circle cx="440" cy="515" r="2.2" fill="var(--accent)" />
              <text x="440" y="538" textAnchor="middle" fill="#898989" fontSize="7" className="font-mono-tech" letterSpacing="1.2">
                LOCAL EDGE
              </text>
            </g>

            {/* =================================================================
                NODE 03: DEFAULT GATEWAY & ISP INFRASTRUCTURE
                ================================================================= */}
            <g ref={ch3GroupRef}>
              <path
                ref={gatewayPathRef}
                d="M 447 515 L 535 515"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.4"
              />

              {/* Default Gateway Node */}
              <rect x="520" y="500" width="30" height="30" rx="4" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
              <line x1="527" y1="511" x2="543" y2="511" stroke="var(--accent)" strokeWidth="1" />
              <line x1="527" y1="519" x2="543" y2="519" stroke="#898989" strokeWidth="1" />
              <text x="535" y="548" textAnchor="middle" fill="#898989" fontSize="7.5" className="font-mono-tech" letterSpacing="1.2">
                GATEWAY
              </text>

              {/* ISP Mesh Network */}
              <g ref={ispMeshGroupRef}>
                {/* Subtle ISP boundary */}
                <rect
                  x="588"
                  y="428"
                  width="168"
                  height="174"
                  rx="8"
                  fill="none"
                  stroke="#292929"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text x="672" y="420" textAnchor="middle" fill="#898989" fontSize="7.5" className="font-mono-tech" letterSpacing="1.6">
                  ISP NETWORK
                </text>

                {/* Secondary ISP grey mesh connections */}
                <line x1="615" y1="515" x2="660" y2="455" stroke="#292929" strokeWidth="1" />
                <line x1="615" y1="515" x2="660" y2="575" stroke="#292929" strokeWidth="1" />
                <line x1="660" y1="455" x2="660" y2="575" stroke="#292929" strokeWidth="1" />
                <line x1="660" y1="575" x2="730" y2="515" stroke="#292929" strokeWidth="1" />

                {/* ISP Routers */}
                <circle cx="615" cy="515" r="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <circle cx="660" cy="455" r="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
                <circle cx="660" cy="575" r="8" fill="#0A0A0A" stroke="#525252" strokeWidth="1" />
                <circle cx="730" cy="515" r="8" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />

                <text x="615" y="537" textAnchor="middle" fill="#898989" fontSize="6.5" className="font-mono-tech">
                  NAT
                </text>
              </g>

              {/* Active ISP Routing Path */}
              <path
                ref={ispActivePathRef}
                d="M 550 515 L 615 515 L 660 455 L 730 515"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.4"
              />
            </g>

            {/* =================================================================
                NODE 04: DNS RESOLUTION HIERARCHY & CACHE
                ================================================================= */}
            <g ref={ch4GroupRef}>
              {/* Query upward from ISP node (660, 455) to DNS Resolver (660, 340) */}
              <path
                ref={dnsQueryUpRef}
                d="M 660 447 L 660 348"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />

              {/* DNS Resolver Node */}
              <rect x="614" y="316" width="92" height="32" rx="4" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
              <text x="660" y="330" textAnchor="middle" fill="#EAE8DF" fontSize="7" className="font-mono-tech" letterSpacing="1">
                DNS RESOLVER
              </text>
              <text x="660" y="341" textAnchor="middle" fill="var(--accent)" fontSize="6" className="font-mono-tech">
                example.com ?
              </text>

              {/* Cache Hit Shortcut Arc */}
              <path
                ref={dnsCacheArcRef}
                d="M 706 332 C 745 362, 745 395, 792 395"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text x="720" y="378" fill="var(--accent)" fontSize="6" className="font-mono-tech">
                CACHE HIT (FAST PATH)
              </text>

              {/* Recursive Hierarchy (on cache miss) */}
              <path
                ref={dnsRootPathRef}
                d="M 706 324 L 785 250"
                fill="none"
                stroke="#898989"
                strokeWidth="1.1"
              />
              <path
                ref={dnsTldPathRef}
                d="M 855 250 L 915 295"
                fill="none"
                stroke="#898989"
                strokeWidth="1.1"
              />
              <path
                ref={dnsAuthPathRef}
                d="M 995 295 L 1045 250"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.2"
              />

              {/* Root DNS */}
              <rect x="785" y="222" width="76" height="32" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
              <text x="823" y="236" textAnchor="middle" fill="#EAE8DF" fontSize="7" className="font-mono-tech">
                ROOT DNS
              </text>
              <text x="823" y="247" textAnchor="middle" fill="#898989" fontSize="6" className="font-mono-tech">
                zone (.)
              </text>

              {/* TLD DNS */}
              <rect x="915" y="279" width="80" height="32" rx="3" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.1" />
              <text x="955" y="293" textAnchor="middle" fill="#EAE8DF" fontSize="7" className="font-mono-tech">
                TLD DNS
              </text>
              <text x="955" y="304" textAnchor="middle" fill="#898989" fontSize="6" className="font-mono-tech">
                .com
              </text>

              {/* Authoritative DNS */}
              <rect x="1038" y="222" width="104" height="32" rx="3" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.2" />
              <text x="1090" y="236" textAnchor="middle" fill="var(--accent)" fontSize="7" className="font-mono-tech">
                AUTHORITATIVE
              </text>
              <text x="1090" y="247" textAnchor="middle" fill="#EAE8DF" fontSize="6" className="font-mono-tech">
                ns1.example.com
              </text>

              {/* Resolved IP Banner */}
              <g ref={dnsResultGroupRef}>
                <line x1="1090" y1="254" x2="965" y2="386" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="795" y="376" width="170" height="34" rx="4" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.3" />
                <text x="880" y="391" textAnchor="middle" fill="#898989" fontSize="6.5" className="font-mono-tech" letterSpacing="1.2">
                  RESOLVED IP ADDRESS
                </text>
                <text x="880" y="403" textAnchor="middle" fill="var(--accent)" fontSize="9.5" className="font-mono-tech" letterSpacing="1">
                  203.0.113.10
                </text>
              </g>
            </g>

            {/* =================================================================
                NODE 05: INTERNET BACKBONE & FIBER OPTIC TOPOLOGY
                ================================================================= */}
            <g ref={ch5GroupRef}>
              {/* Alternate muted grey routes across Autonomous Systems */}
              <g ref={backboneAltPathsRef}>
                <path d="M 730 515 L 805 445 L 915 445 L 1015 470 L 1135 515" fill="none" stroke="#2D2D2D" strokeWidth="1" />
                <path d="M 730 515 L 820 595 L 950 595 L 1045 565 L 1135 515" fill="none" stroke="#2D2D2D" strokeWidth="1" />
                <line x1="805" y1="445" x2="820" y2="595" stroke="#242424" strokeWidth="1" />
                <line x1="915" y1="445" x2="950" y2="595" stroke="#242424" strokeWidth="1" />
                <line x1="875" y1="515" x2="915" y2="445" stroke="#242424" strokeWidth="1" />
                <line x1="975" y1="515" x2="950" y2="595" stroke="#242424" strokeWidth="1" />

                {/* Alternate AS nodes */}
                <circle cx="805" cy="445" r="5" fill="#0A0A0A" stroke="#444444" strokeWidth="1" />
                <circle cx="915" cy="445" r="5" fill="#0A0A0A" stroke="#444444" strokeWidth="1" />
                <circle cx="820" cy="595" r="5" fill="#0A0A0A" stroke="#444444" strokeWidth="1" />
                <circle cx="950" cy="595" r="5" fill="#0A0A0A" stroke="#444444" strokeWidth="1" />
              </g>

              {/* Active Mint Fiber Optic Backbone Path */}
              <path
                ref={backboneActivePathRef}
                d="M 730 515 C 765 515, 775 490, 815 490 C 850 490, 855 520, 895 520 C 935 520, 945 475, 990 475 C 1035 475, 1055 515, 1135 515"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />

              {/* Active Backbone Hop Nodes */}
              {[
                { x: 815, y: 490, label: 'AS64501' },
                { x: 895, y: 520, label: 'AS64502' },
                { x: 990, y: 475, label: 'AS64503' },
              ].map((hop, idx) => (
                <g key={hop.label}>
                  <circle cx={hop.x} cy={hop.y} r="9" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                  <circle cx={hop.x} cy={hop.y} r="3" fill="var(--accent)" />
                  <text
                    x={hop.x}
                    y={hop.y - 14}
                    textAnchor="middle"
                    fill="#EAE8DF"
                    fontSize="7"
                    className="font-mono-tech"
                    letterSpacing="1"
                  >
                    {hop.label}
                  </text>
                  <text
                    x={hop.x}
                    y={hop.y + 20}
                    textAnchor="middle"
                    fill="#898989"
                    fontSize="6"
                    className="font-mono-tech"
                  >
                    HOP 0{idx + 2}
                  </text>
                </g>
              ))}

              {/* Simplified Traceroute & Multi-path Callout */}
              <g ref={traceroutePanelRef}>
                <text x="900" y="622" textAnchor="middle" fill="#898989" fontSize="7" className="font-mono-tech" letterSpacing="1.3">
                  FIBER OPTIC BACKBONE · PACKETS MAY TAKE DIFFERENT DYNAMIC ROUTES
                </text>
              </g>
            </g>

            {/* =================================================================
                NODE 06: DESTINATION DATA CENTER INFRASTRUCTURE
                ================================================================= */}
            <g ref={ch6GroupRef}>
              {/* Architectural Data Center Frame */}
              <rect
                x="1125"
                y="392"
                width="245"
                height="232"
                rx="4"
                fill="#0A0A0A"
                stroke="#292929"
                strokeWidth="1.2"
              />
              <text x="1248" y="382" textAnchor="middle" fill="#898989" fontSize="8" className="font-mono-tech" letterSpacing="2">
                DATA CENTER · 203.0.113.10
              </text>

              {/* Wireframe Server Racks */}
              <g ref={dcRacksRef}>
                {/* Load Balancer Rack */}
                <rect x="1142" y="472" width="46" height="86" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                {[0, 1, 2, 3].map((slot) => (
                  <line
                    key={slot}
                    x1="1148"
                    y1={488 + slot * 16}
                    x2="1182"
                    y2={488 + slot * 16}
                    stroke={slot === 1 ? 'var(--accent)' : '#3A3A3A'}
                    strokeWidth="1"
                  />
                ))}
                <text x="1165" y="574" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">
                  LOAD
                </text>
                <text x="1165" y="583" textAnchor="middle" fill="#898989" fontSize="6.5" className="font-mono-tech">
                  BALANCER
                </text>

                {/* Application Server Racks (2 tiers) */}
                <rect x="1222" y="422" width="52" height="68" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                {[0, 1, 2].map((slot) => (
                  <line
                    key={slot}
                    x1="1228"
                    y1={436 + slot * 16}
                    x2="1268"
                    y2={436 + slot * 16}
                    stroke={slot === 0 ? 'var(--accent)' : '#3A3A3A'}
                    strokeWidth="1"
                  />
                ))}
                <text x="1248" y="414" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">
                  APP SERVER
                </text>

                <rect x="1222" y="520" width="52" height="68" rx="2" fill="#0A0A0A" stroke="#3A3A3A" strokeWidth="1" />
                {[0, 1, 2].map((slot) => (
                  <line key={slot} x1="1228" y1={534 + slot * 16} x2="1268" y2={534 + slot * 16} stroke="#292929" strokeWidth="1" />
                ))}
                <text x="1248" y="601" textAnchor="middle" fill="#898989" fontSize="6" className="font-mono-tech">
                  APP REPLICA
                </text>

                {/* Database Wireframe Rack */}
                <rect x="1302" y="468" width="52" height="94" rx="2" fill="#0A0A0A" stroke="#EAE8DF" strokeWidth="1.2" />
                <ellipse cx="1328" cy="492" rx="16" ry="5" fill="none" stroke="var(--accent)" strokeWidth="1" />
                <path d="M 1312 492 L 1312 528 A 16 5 0 0 0 1344 528 L 1344 492" fill="none" stroke="#EAE8DF" strokeWidth="1" />
                <path d="M 1312 510 A 16 5 0 0 0 1344 510" fill="none" stroke="#3A3A3A" strokeWidth="0.9" />
                <text x="1328" y="577" textAnchor="middle" fill="#EAE8DF" fontSize="6.5" className="font-mono-tech">
                  DATABASE
                </text>
              </g>

              {/* Internal Data Center Request / Query Paths */}
              <path
                ref={dcLbToAppRef}
                d="M 1188 505 L 1222 456"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.4"
              />
              <path
                ref={dcAppToDbRef}
                d="M 1274 456 L 1302 496"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.4"
              />
              <path
                ref={dcDbToAppRef}
                d="M 1302 518 L 1274 472 L 1188 518"
                fill="none"
                stroke="#EAE8DF"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            </g>

            {/* =================================================================
                CHAPTER 07: RETURN JOURNEY ARC (SERVER -> SMARTPHONE)
                ================================================================= */}
            <path
              ref={ch7ReturnPathRef}
              d="M 1135 535 C 940 660, 520 660, 196 530"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            <g ref={ch7MetaRef}>
              <text x="665" y="638" textAnchor="middle" fill="var(--accent)" fontSize="8" className="font-mono-tech" letterSpacing="1.6">
                HTTP RESPONSE · TLS ENCRYPTED · QUIC (HTTP/3) OR TCP (HTTP/2)
              </text>
            </g>

            {/* =================================================================
                CHAPTER 08: PANORAMIC OVERVIEW OVERLAY
                ================================================================= */}
            <g ref={ch8PanoramaOverlayRef}>
              <text x="720" y="672" textAnchor="middle" fill="#898989" fontSize="8.5" className="font-mono-tech" letterSpacing="2.4">
                END-TO-END PACKET PATH · CLIENT ↔ ACCESS ↔ GATEWAY ↔ DNS ↔ BACKBONE ↔ DATA CENTER
              </text>
            </g>

            {/* =================================================================
                ANIMATED DATA PACKETS (CONTROLLED BY getPointAtLength)
                ================================================================= */}
            <g ref={packetForwardRef} filter="url(#mintGlow)">
              <PacketGlyph label="REQ" />
            </g>
            <g ref={packetDnsRef} filter="url(#mintGlow)">
              <PacketGlyph label="DNS" size={0.9} />
            </g>
            <g ref={packetReturnRef} filter="url(#mintGlow)">
              <PacketGlyph label="200 OK" />
            </g>
            <g ref={packetAmbientARef} filter="url(#mintGlow)">
              <PacketGlyph size={0.85} />
            </g>
            <g ref={packetAmbientBRef} filter="url(#mintGlow)">
              <PacketGlyph size={0.85} />
            </g>
          </g>
          </g>
        </svg>

        {/* ===================================================================
            SYNCHRONIZED EDITORIAL CHAPTER COPY (STRICT LEFT SAFE ZONE)
            =================================================================== */}
        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-6 sm:px-10 lg:px-14 pointer-events-none">
          {CHAPTERS.map((chapter, idx) => (
            <div
              key={chapter.id}
              ref={(el) => {
                textBlockRefs.current[idx] = el;
              }}
              className="absolute top-16 sm:top-20 left-6 sm:left-10 lg:left-12 w-[31%] max-w-[420px] min-w-[260px] space-y-3"
            >
              <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-accent">
                {chapter.label}
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold tracking-[-0.02em] leading-[1.08] text-[#EAE8DF]">
                {chapter.headline}
              </h2>

              <p className="text-sm lg:text-[15px] text-[#898989] leading-relaxed">
                {chapter.supportingText}
              </p>

              {/* Chapter 02 Interactive Access Path Switcher */}
              {idx === 1 && (
                <div className="pt-1 pointer-events-auto flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#898989] mr-1">
                    ACTIVE PATH:
                  </span>
                  <button
                    type="button"
                    onClick={() => setAccessMode('wifi')}
                    className={`px-3 py-1 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer whitespace-nowrap ${
                      accessMode === 'wifi'
                        ? 'border-accent text-accent bg-accent/10'
                        : 'border-[#292929] text-[#898989] hover:text-[#EAE8DF]'
                    }`}
                  >
                    Wi-Fi
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccessMode('cellular')}
                    className={`px-3 py-1 font-mono-tech text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer whitespace-nowrap ${
                      accessMode === 'cellular'
                        ? 'border-accent text-accent bg-accent/10'
                        : 'border-[#292929] text-[#898989] hover:text-[#EAE8DF]'
                    }`}
                  >
                    Cellular
                  </button>
                </div>
              )}

              {/* Unboxed Monospace Technical Labels (Zero-Pill Rule) */}
              <div className="pt-2 border-t border-[#292929]">
                <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EAE8DF]/80 leading-relaxed">
                  {chapter.technicalLabels.join('  ·  ')}
                </p>
                {chapter.technicalNote && (
                  <p className="mt-1.5 font-mono-tech text-[11px] text-[#898989] leading-relaxed">
                    {chapter.technicalNote}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* =================================================================
              FINALE STATEMENT & REPLAY CTA (END OF CHAPTER 08)
              ================================================================= */}
          <div
            ref={finaleRef}
            className="absolute top-16 sm:top-20 left-6 sm:left-10 lg:left-14 max-w-[500px] space-y-4"
          >
            <p className="font-mono-tech text-[11px] tracking-[0.22em] uppercase text-accent">
              08 / THE CONNECTED WORLD
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold tracking-[-0.02em] leading-[1.08] text-[#EAE8DF]">
              THE INTERNET IS NOT INVISIBLE.
              <br />
              IT&apos;S JUST HAPPENING FASTER THAN YOU CAN SEE.
            </h2>
            <p className="text-sm sm:text-base text-[#898989]">
              Every tap is a journey through a world of connections.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-3 px-6 py-3 border border-accent text-[#0A0A0A] bg-accent hover:bg-[#EAE8DF] hover:border-[#EAE8DF] transition-colors font-mono-tech text-xs font-medium tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>EXPLORE THE JOURNEY AGAIN</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
