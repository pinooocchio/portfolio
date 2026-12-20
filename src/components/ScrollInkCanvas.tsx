"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export interface ScrollInkCanvasHandle {
  rebuild: (container: HTMLElement, isMobile: boolean) => number;
  setProgress: (progress: number) => void;
  getProgressForDocY: (targetDocY: number) => number;
  getEndDocY: () => number;
  getStartDocY: () => number;
  getViewportPointAtProgress: (progress: number) => {
    x: number;
    y: number;
    dx: number;
    dy: number;
    isEnd: boolean;
  } | null;
  getTotalLength: () => number;
  showAllImmediately: () => void;
}

interface AnchorPoint {
  x: number;
  y: number;
}

function measureAnchor(container: HTMLElement, name: string): AnchorPoint | null {
  const el = container.querySelector<HTMLElement>(`[data-ink-anchor="${name}"]`);
  if (!el) return null;
  // Ignore hidden (display: none) elements such as `hidden md:block` on mobile
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return null;
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0 && r.left === 0 && r.top === 0) return null;
  const cRect = container.getBoundingClientRect();
  return {
    x: r.left - cRect.left + r.width / 2,
    y: r.top - cRect.top + r.height / 2,
  };
}

function measureSectionTop(container: HTMLElement, id: string): number | null {
  const el = container.querySelector<HTMLElement>(`#${id}`);
  if (!el) return null;
  return el.getBoundingClientRect().top - container.getBoundingClientRect().top;
}

/**
 * Generates an airy, hand-drawn looping spring coil between two points
 * (used below the Hero buttons next to the whisper note on BOTH desktop and mobile).
 */
function buildHeroSpringPath(start: AnchorPoint, end: AnchorPoint, scale = 1): string {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const p1 = { x: start.x + dx * 0.62, y: start.y + dy * 0.42 };
  const p2 = { x: end.x - 12 * scale, y: start.y + dy * 0.72 };

  return [
    `M ${start.x.toFixed(1)} ${start.y.toFixed(1)}`,
    // Sweeps softly downward below the Scroll cue and arcs left toward the spring coil
    `C ${(start.x + 12 * scale).toFixed(1)} ${(start.y + 54 * scale).toFixed(1)}, ${(p1.x + 68 * scale).toFixed(1)} ${(p1.y - 8 * scale).toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    // First playful hand-drawn loop
    `C ${(p1.x - 42 * scale).toFixed(1)} ${(p1.y + 6 * scale).toFixed(1)}, ${(p2.x - 48 * scale).toFixed(1)} ${(p2.y - 38 * scale).toFixed(1)}, ${(p2.x + 4 * scale).toFixed(1)} ${(p2.y - 18 * scale).toFixed(1)}`,
    `C ${(p2.x + 54 * scale).toFixed(1)} ${(p2.y + 2 * scale).toFixed(1)}, ${(p2.x + 36 * scale).toFixed(1)} ${(p2.y + 42 * scale).toFixed(1)}, ${(end.x - 24 * scale).toFixed(1)} ${(end.y - 8 * scale).toFixed(1)}`,
    // Smooth exit curling right toward About margin
    `C ${(end.x - 62 * scale).toFixed(1)} ${(end.y + 28 * scale).toFixed(1)}, ${(end.x - 28 * scale).toFixed(1)} ${(end.y + 54 * scale).toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`,
  ].join(" ");
}

/**
 * Unified flowing choreography used on BOTH desktop and mobile:
 * - Same sweeping curves, spring coil, cursive loop, alternating Process waves,
 *   Selected Work outer-right gutter, "still here?" loop, and final curl to
 *   rest right beside the period of "the network."
 * - Automatically scales loop radii and margin offsets to fit narrow 390px screens
 *   cleanly with zero drift and zero clipping.
 */
function buildFlowingPath(container: HTMLElement, isMobile: boolean): string {
  const width = container.offsetWidth;
  const height = container.scrollHeight;
  const cRect = container.getBoundingClientRect();
  const s = isMobile ? 0.56 : 1; // proportional curve/loop scale

  const padX = isMobile ? 16 : Math.max(40, Math.min(96, width * 0.065));
  const leftMargin = isMobile ? 18 : Math.max(padX, width * 0.09);

  const heroStart = measureAnchor(container, "hero-start") ?? {
    x: isMobile ? width * 0.66 : width * 0.62,
    y: isMobile ? 620 : 690,
  };
  const heroSpring = measureAnchor(container, "hero-spring") ?? {
    x: isMobile ? width * 0.2 : width * 0.22,
    y: isMobile ? 740 : 820,
  };
  const aboutTop = measureSectionTop(container, "about") ?? 920;
  const processTop = measureSectionTop(container, "process") ?? 1480;
  const workTop = measureSectionTop(container, "work") ?? 2850;

  const aboutLead = measureAnchor(container, "about-lead") ?? {
    x: isMobile ? width - 18 : width * 0.84,
    y: aboutTop + 96,
  };
  const aboutEnd = measureAnchor(container, "about-end") ?? {
    x: isMobile ? width * 0.72 : width * 0.78,
    y: processTop - 90,
  };
  const processLead = measureAnchor(container, "process-lead") ?? {
    x: isMobile ? width - 18 : width * 0.86,
    y: processTop + 96,
  };

  // Measure each Process step anchor (on mobile, space evenly along real #process height!)
  const processSpan = Math.max(520, workTop - processTop - 260);
  const pAnchor = (n: number, isRight: boolean): AnchorPoint => {
    const measured = measureAnchor(container, `process-${n}`);
    if (measured) return measured;
    const stepY = processTop + 230 + ((n - 1) / 3) * Math.max(360, processSpan - 180);
    const x = isMobile
      ? isRight
        ? width - 22
        : 22
      : isRight
        ? width * 0.48
        : width * 0.5;
    return { x, y: stepY };
  };

  const p1 = pAnchor(1, false);
  const p2 = pAnchor(2, true);
  const p3 = pAnchor(3, false);
  const p4 = pAnchor(4, true);

  const workAfter = measureAnchor(container, "work-after") ?? {
    x: isMobile ? width * 0.44 : width * 0.46,
    y: height - 920,
  };
  const contactRest = measureAnchor(container, "contact-rest") ?? {
    x: isMobile ? width * 0.62 : width * 0.34,
    y: height - 620,
  };

  // Measure the real Work grid box so the ink path stays STRICTLY outside the cards
  const workGridEl = container.querySelector<HTMLElement>("#work-grid");
  let workRailX = isMobile ? width - 12 : Math.min(width - 28, width * 0.94);
  let workTopY = p4.y + (isMobile ? 180 : 240);
  let workBottomY = workAfter.y - 40;
  if (workGridEl) {
    const wg = workGridEl.getBoundingClientRect();
    const gridRight = wg.right - cRect.left;
    workRailX = isMobile
      ? Math.min(width - 10, gridRight + 13)
      : Math.min(width - 22, gridRight + 34);
    workTopY = wg.top - cRect.top - (isMobile ? 28 : 48);
    workBottomY = wg.bottom - cRect.top + (isMobile ? 26 : 34);
  }

  const rightMargin = isMobile
    ? width - 16
    : Math.min(width - 26, Math.max(aboutLead.x, width * 0.87));

  const segments: string[] = [];

  // 1) Hero start -> identical playful spring loop on left -> silky S-curve into About right margin
  const springTarget: AnchorPoint = {
    x: Math.max(
      leftMargin + (isMobile ? 22 : 40),
      Math.min(width * 0.3, heroSpring.x + (isMobile ? 8 : 12))
    ),
    y: heroSpring.y + (isMobile ? 18 : 28),
  };
  segments.push(buildHeroSpringPath(heroStart, springTarget, s));

  const heroToAboutY = springTarget.y + (aboutLead.y - springTarget.y) * 0.55;
  segments.push(
    `C ${(springTarget.x + 160 * s).toFixed(1)} ${(springTarget.y + 90 * s).toFixed(1)}, ${(rightMargin - 170 * s).toFixed(1)} ${(heroToAboutY - 20 * s).toFixed(1)}, ${rightMargin.toFixed(1)} ${aboutLead.y.toFixed(1)}`
  );

  // Calm vertical wave down right margin beside About
  const aboutMidY = (aboutLead.y + aboutEnd.y) / 2;
  const loopBaseX = isMobile ? Math.max(width * 0.68, aboutEnd.x) : Math.max(aboutEnd.x, width * 0.76);
  segments.push(
    `C ${(rightMargin + 12 * s).toFixed(1)} ${(aboutLead.y + 110 * s).toFixed(1)}, ${(rightMargin - 22 * s).toFixed(1)} ${(aboutMidY + 40 * s).toFixed(1)}, ${loopBaseX.toFixed(1)} ${(aboutEnd.y - 10 * s).toFixed(1)}`
  );

  // Small cursive loop exiting About
  segments.push(
    `C ${(loopBaseX - 38 * s).toFixed(1)} ${(aboutEnd.y + 38 * s).toFixed(1)}, ${(loopBaseX + 26 * s).toFixed(1)} ${(aboutEnd.y + 72 * s).toFixed(1)}, ${(loopBaseX + 8 * s).toFixed(1)} ${(aboutEnd.y + 110 * s).toFixed(1)}`
  );

  // Skirt cleanly along right paper margin past the Process heading
  const pLeadX = isMobile ? width - 16 : Math.max(processLead.x, width * 0.84);
  segments.push(
    `C ${(loopBaseX - 18 * s).toFixed(1)} ${(aboutEnd.y + 150 * s).toFixed(1)}, ${(pLeadX + 10 * s).toFixed(1)} ${(processLead.y - 50 * s).toFixed(1)}, ${pLeadX.toFixed(1)} ${(processLead.y + (isMobile ? 42 : 68)).toFixed(1)}`
  );

  // Sweep gracefully into Process Step 1
  segments.push(
    `C ${(pLeadX - 24 * s).toFixed(1)} ${(processLead.y + (isMobile ? 96 : 165)).toFixed(1)}, ${(p1.x + (isMobile ? 40 : 120)).toFixed(1)} ${(p1.y - (isMobile ? 80 : 135)).toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`
  );

  // 2) Winding timeline weaving organically through all 4 Process steps (same rhythm on mobile & PC!)
  const p12MidY = (p1.y + p2.y) / 2;
  segments.push(
    `C ${(p1.x + 56 * s).toFixed(1)} ${(p1.y + 82 * s).toFixed(1)}, ${(p2.x - 56 * s).toFixed(1)} ${(p12MidY + 12 * s).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  );

  const p23MidY = (p2.y + p3.y) / 2;
  segments.push(
    `C ${(p2.x + 56 * s).toFixed(1)} ${(p2.y + 82 * s).toFixed(1)}, ${(p3.x - 56 * s).toFixed(1)} ${(p23MidY + 12 * s).toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`
  );

  const p34MidY = (p3.y + p4.y) / 2;
  segments.push(
    `C ${(p3.x + 56 * s).toFixed(1)} ${(p3.y + 82 * s).toFixed(1)}, ${(p4.x - 56 * s).toFixed(1)} ${(p34MidY + 12 * s).toFixed(1)}, ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`
  );

  // 3) Exit Step 4 out to the outer right rail STRICTLY OUTSIDE #work-grid
  segments.push(
    `C ${(p4.x + 70 * s).toFixed(1)} ${(p4.y + 115 * s).toFixed(1)}, ${(workRailX - 8 * s).toFixed(1)} ${(workTopY - 90 * s).toFixed(1)}, ${workRailX.toFixed(1)} ${workTopY.toFixed(1)}`
  );

  // Gentle vertical wave right outside the card column/row
  const gridMidY = (workTopY + workBottomY) / 2;
  segments.push(
    `C ${(workRailX + 7 * s).toFixed(1)} ${(workTopY + 120 * s).toFixed(1)}, ${(workRailX - 4 * s).toFixed(1)} ${(gridMidY - 100 * s).toFixed(1)}, ${workRailX.toFixed(1)} ${gridMidY.toFixed(1)}`
  );
  segments.push(
    `C ${(workRailX + 6 * s).toFixed(1)} ${(gridMidY + 100 * s).toFixed(1)}, ${(workRailX - 4 * s).toFixed(1)} ${(workBottomY - 70 * s).toFixed(1)}, ${(workRailX - 14 * s).toFixed(1)} ${workBottomY.toFixed(1)}`
  );

  // Sweep back inward BELOW the Work cards to "still here?"
  segments.push(
    `C ${(workRailX - 56 * s).toFixed(1)} ${(workBottomY + 54 * s).toFixed(1)}, ${(workAfter.x + 130 * s).toFixed(1)} ${(workAfter.y - 24 * s).toFixed(1)}, ${(workAfter.x + 12 * s).toFixed(1)} ${(workAfter.y - 6 * s).toFixed(1)}`
  );

  // Measure exact top of the CONNECT eyebrow so the ink curve clears it cleanly
  const contactTop = measureSectionTop(container, "contact") ?? contactRest.y - 260;
  const connectClearY = Math.max(workAfter.y + 84, contactTop + (isMobile ? 48 : 68));
  const contactOuterLeft = isMobile ? 14 : Math.max(22, Math.min(58, leftMargin - 76));

  // Playful little loop next to "still here?"
  segments.push(
    `C ${(workAfter.x - 56 * s).toFixed(1)} ${(workAfter.y + 14 * s).toFixed(1)}, ${(workAfter.x - 46 * s).toFixed(1)} ${(workAfter.y + 70 * s).toFixed(1)}, ${(workAfter.x + 2 * s).toFixed(1)} ${(workAfter.y + 52 * s).toFixed(1)}`
  );

  // Step 1: Sweep cleanly LEFT above CONNECT in open cream space (never slicing diagonally across it)
  segments.push(
    `C ${(workAfter.x + 34 * s).toFixed(1)} ${(workAfter.y + 38 * s).toFixed(1)}, ${(contactOuterLeft + 18 * s).toFixed(1)} ${(connectClearY - 46 * s).toFixed(1)}, ${contactOuterLeft.toFixed(1)} ${connectClearY.toFixed(1)}`
  );

  // Step 2: Glide gently straight down the empty left cream margin strictly LEFT of CONNECT & headline
  const dipBelowY = contactRest.y + (isMobile ? 18 : 24);
  segments.push(
    `C ${(contactOuterLeft - 4).toFixed(1)} ${((connectClearY + contactRest.y) * 0.5).toFixed(1)}, ${contactOuterLeft.toFixed(1)} ${(contactRest.y - 24).toFixed(1)}, ${contactOuterLeft.toFixed(1)} ${(contactRest.y - 10).toFixed(1)}`
  );

  // 4) Gentle bottom approach curving right to rest beside the final period of "the network."
  segments.push(
    `C ${contactOuterLeft.toFixed(1)} ${dipBelowY.toFixed(1)}, ${(contactRest.x - 100 * s).toFixed(1)} ${(dipBelowY + 8 * s).toFixed(1)}, ${(contactRest.x - 16 * s).toFixed(1)} ${(contactRest.y + 16 * s).toFixed(1)}`
  );
  segments.push(
    `C ${(contactRest.x + 14 * s).toFixed(1)} ${(contactRest.y + 20 * s).toFixed(1)}, ${(contactRest.x + 16 * s).toFixed(1)} ${(contactRest.y + 6 * s).toFixed(1)}, ${(contactRest.x + 4).toFixed(1)} ${(contactRest.y + 1).toFixed(1)}`
  );

  return segments.join(" ");
}

const ScrollInkCanvas = forwardRef<ScrollInkCanvasHandle>(function ScrollInkCanvas(_, ref) {
  const svgRef = useRef<SVGSVGElement>(null);
  const guidePathRef = useRef<SVGPathElement>(null);
  const drawPathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const lengthRef = useRef(0);
  const containerRef = useRef<HTMLElement | null>(null);
  const currentProgressRef = useRef(0);
  // Monotone arc-length lookup table mapping document Y -> exact path progress [0..1]
  // Keeps the fountain pen nib permanently inside the viewport across coils, waves, and tall mobile pages!
  const yTableRef = useRef<{ y: number; p: number }[]>([]);

  const applyDash = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    currentProgressRef.current = clamped;
    const len = lengthRef.current;
    if (len <= 0) return;

    const drawEl = drawPathRef.current;
    if (drawEl) {
      drawEl.style.strokeDashoffset = `${(len * (1 - clamped)).toFixed(2)}`;
    }

    // Subtle royal-blue wet-ink highlight trailing the nib by ~110px
    const activeEl = activePathRef.current;
    if (activeEl) {
      const tipLen = Math.min(120, Math.max(40, len * 0.028));
      const drawn = len * clamped;
      const visibleTip = Math.min(tipLen, drawn);
      activeEl.style.strokeDasharray = `${visibleTip.toFixed(2)} ${Math.max(1, len).toFixed(2)}`;
      activeEl.style.strokeDashoffset = `${(-(drawn - visibleTip)).toFixed(2)}`;
      activeEl.style.opacity =
        clamped > 0.002 && clamped < 0.998 ? "0.85" : clamped >= 0.998 ? "0.55" : "0";
    }
  };

  useImperativeHandle(ref, () => ({
    rebuild(container, isMobile) {
      containerRef.current = container;
      const svg = svgRef.current;
      const guide = guidePathRef.current;
      const draw = drawPathRef.current;
      const active = activePathRef.current;
      if (!svg || !guide || !draw || !active) return 0;

      const w = container.offsetWidth;
      const h = container.scrollHeight;
      svg.setAttribute("width", `${w}`);
      svg.setAttribute("height", `${h}`);
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const d = buildFlowingPath(container, isMobile);
      guide.setAttribute("d", d);
      draw.setAttribute("d", d);
      active.setAttribute("d", d);

      const len = draw.getTotalLength();
      lengthRef.current = len;
      draw.style.strokeDasharray = `${len}`;

      // Build monotone Y -> progress lookup table (320 samples = ~0.2ms, zero scroll-time cost!)
      const samples = 320;
      const table: { y: number; p: number }[] = [];
      let maxY = -Infinity;
      for (let i = 0; i <= samples; i++) {
        const p = i / samples;
        const pt = draw.getPointAtLength(p * len);
        if (pt.y >= maxY) {
          maxY = pt.y;
          table.push({ y: pt.y, p });
        }
      }
      yTableRef.current = table;

      applyDash(currentProgressRef.current);
      return len;
    },
    getStartDocY() {
      const t = yTableRef.current;
      return t.length > 0 ? t[0].y : 0;
    },
    getEndDocY() {
      const t = yTableRef.current;
      return t.length > 0 ? t[t.length - 1].y : 0;
    },
    getProgressForDocY(targetDocY) {
      const t = yTableRef.current;
      if (t.length === 0) return 0;
      if (targetDocY <= t[0].y) return 0;
      if (targetDocY >= t[t.length - 1].y) return 1;

      // Binary search monotone Y table
      let lo = 0;
      let hi = t.length - 1;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (t[mid].y <= targetDocY) lo = mid;
        else hi = mid;
      }
      const a = t[lo];
      const b = t[hi];
      const span = b.y - a.y;
      if (span <= 0.001) return b.p;
      return a.p + ((targetDocY - a.y) / span) * (b.p - a.p);
    },
    setProgress(progress) {
      applyDash(progress);
    },
    getViewportPointAtProgress(progress) {
      const draw = drawPathRef.current;
      const container = containerRef.current;
      const len = lengthRef.current;
      if (!draw || !container || len <= 0) return null;

      const clamped = Math.max(0, Math.min(1, progress));
      const dist = clamped * len;
      const pt = draw.getPointAtLength(dist);
      const prev = draw.getPointAtLength(Math.max(0, dist - 3));
      const rect = container.getBoundingClientRect();

      return {
        x: rect.left + pt.x,
        y: rect.top + pt.y,
        dx: pt.x - prev.x,
        dy: pt.y - prev.y,
        isEnd: clamped >= 0.995,
      };
    },
    getTotalLength() {
      return lengthRef.current;
    },
    showAllImmediately() {
      const draw = drawPathRef.current;
      const active = activePathRef.current;
      const len = lengthRef.current;
      if (draw && len > 0) {
        draw.style.strokeDashoffset = "0";
      }
      if (active) {
        active.style.opacity = "0";
      }
      currentProgressRef.current = 1;
    },
  }));

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-10 overflow-visible"
      fill="none"
    >
      {/* Ultra-faint pencil ghost preview so the paper feels thoughtfully sketched */}
      <path
        ref={guidePathRef}
        fill="none"
        stroke="#5A5854"
        strokeWidth="1"
        strokeDasharray="3 7"
        strokeLinecap="round"
        opacity="0.11"
      />
      {/* Main continuous ink path drawn by the fountain pen */}
      <path
        ref={drawPathRef}
        fill="none"
        stroke="#5A5854"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      {/* Fresh royal-blue wet-ink sheen directly behind the moving nib */}
      <path
        ref={activePathRef}
        fill="none"
        stroke="#1A3A8F"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0"
      />
    </svg>
  );
});

export default ScrollInkCanvas;
