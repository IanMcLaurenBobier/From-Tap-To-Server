import React from 'react';

/**
 * Helper to move an SVG element along an SVGPathElement using normalized progress t in [0, 1].
 * Executed directly on DOM nodes inside GSAP onUpdate to avoid React re-renders per frame.
 */
export function positionAlongPath(
  pathEl: SVGPathElement | null,
  targetEl: SVGGElement | null,
  progress: number
): void {
  if (!pathEl || !targetEl) return;
  const total = pathEl.getTotalLength();
  if (!total) return;
  const clamped = Math.max(0, Math.min(1, progress));
  const pt = pathEl.getPointAtLength(clamped * total);
  targetEl.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
}

/**
 * Helper to configure a stroke-drawing path for GSAP dashoffset animations.
 */
export function prepareStrokeDraw(pathEl: SVGGeometryElement | null): number {
  if (!pathEl) return 0;
  const len = pathEl.getTotalLength();
  pathEl.style.strokeDasharray = `${len}`;
  pathEl.style.strokeDashoffset = `${len}`;
  return len;
}

interface PacketGlyphProps {
  label?: string;
  size?: number;
}

export const PacketGlyph: React.FC<PacketGlyphProps> = ({ label, size = 1 }) => {
  return (
    <g transform={`scale(${size})`}>
      <circle r="11" fill="var(--accent)" opacity="0.16" />
      <circle r="6" fill="#0A0A0A" stroke="var(--accent)" strokeWidth="1.5" />
      <circle r="2.5" fill="var(--accent)" />
      {label ? (
        <text
          x="0"
          y="-14"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="8.5"
          className="font-mono-tech"
          letterSpacing="1.2"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
};
