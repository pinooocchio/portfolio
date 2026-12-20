"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export interface HeroStrokeInfo {
  path: SVGPathElement;
  length: number;
  weight: number; // relative time share
}

export interface HeroInkTitleHandle {
  getSvg: () => SVGSVGElement | null;
  getStrokes: () => HeroStrokeInfo[];
  showAllImmediately: () => void;
  resetStrokes: () => void;
}

/**
 * Single-centerline cursive SVG paths spelling "portfolio"
 * Crafted with natural fountain-pen rhythm, descenders, loops,
 * separate t-crossbar and i-dot strokes so the pen visibly writes and lifts.
 */
const HERO_STROKES: { id: string; d: string; width: number; weight: number }[] = [
  // Main connected cursive word: "portfolio"
  {
    id: "word",
    width: 8.6,
    weight: 0.89,
    d: [
      // Gentle lead-in into 'p'
      "M 30 144 C 46 130, 62 110, 82 88",
      // 'p' stem down through descender
      "C 79 124, 70 176, 58 228",
      // Retrace up 'p' stem into open calligraphic bowl
      "C 66 196, 76 150, 90 120",
      "C 104 94, 134 94, 141 122",
      "C 146 146, 122 172, 92 166",
      "C 118 164, 146 154, 166 136",
      // 'o' (first) — arch over, loop counter-clockwise, high exit bridge
      "C 178 118, 198 106, 214 114",
      "C 192 104, 164 118, 164 146",
      "C 164 170, 196 174, 216 152",
      "C 228 138, 226 118, 212 112",
      "C 228 122, 246 122, 260 112",
      // 'r' — calligraphic shoulder, dipped flat bar, gentle drop
      "C 266 102, 272 96, 278 102",
      "C 286 110, 296 108, 306 102",
      "C 298 124, 292 146, 298 160",
      "C 304 172, 326 164, 344 138",
      // 't' — tall stem up and down
      "C 358 110, 369 78, 378 52",
      "C 369 86, 358 126, 356 154",
      "C 355 170, 378 172, 404 144",
      // 'f' — soaring ascender loop, long slant to descender loop, waist tie
      "C 424 120, 452 72, 462 42",
      "C 468 24, 444 26, 434 58",
      "C 418 108, 402 184, 392 224",
      "C 386 248, 412 246, 424 214",
      "C 432 192, 436 162, 442 142",
      "C 454 142, 474 136, 494 126",
      // 'o' (second)
      "C 510 112, 530 105, 546 114",
      "C 524 104, 494 120, 494 148",
      "C 494 172, 526 174, 548 150",
      "C 560 136, 558 118, 544 112",
      "C 562 122, 584 116, 606 96",
      // 'l' — graceful tall cursive loop
      "C 626 76, 646 50, 650 38",
      "C 654 24, 632 30, 622 60",
      "C 608 102, 598 142, 604 160",
      "C 610 174, 640 168, 668 134",
      // 'i' — short stem
      "C 678 122, 686 108, 692 102",
      "C 686 122, 680 144, 684 160",
      "C 690 172, 718 166, 742 138",
      // 'o' (third) + finishing flourish
      "C 758 116, 778 106, 796 114",
      "C 772 104, 742 120, 742 148",
      "C 742 172, 776 174, 798 150",
      "C 810 136, 808 118, 794 112",
      "C 816 124, 846 124, 876 110",
    ].join(" "),
  },
  // 't' crossbar (pen lifts briefly to write this!)
  {
    id: "t-cross",
    width: 7.2,
    weight: 0.08,
    d: "M 332 92 C 356 88, 384 84, 412 81",
  },
  // 'i' dot (pen lifts briefly to dot the i!)
  {
    id: "i-dot",
    width: 9.2,
    weight: 0.03,
    d: "M 702 74 C 704 71, 708 69, 711 70",
  },
];

const HeroInkTitle = forwardRef<HeroInkTitleHandle>(function HeroInkTitle(_, ref) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useImperativeHandle(ref, () => ({
    getSvg: () => svgRef.current,
    getStrokes: () =>
      HERO_STROKES.map((s, i) => {
        const el = pathRefs.current[i];
        const length = el ? el.getTotalLength() : 0;
        return {
          path: el!,
          length,
          weight: s.weight,
        };
      }).filter((item) => Boolean(item.path) && item.length > 0),
    showAllImmediately: () => {
      pathRefs.current.forEach((el) => {
        if (!el) return;
        el.style.strokeDashoffset = "0";
        el.style.opacity = "1";
      });
    },
    resetStrokes: () => {
      pathRefs.current.forEach((el) => {
        if (!el) return;
        const len = el.getTotalLength();
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
        el.style.opacity = "1";
      });
    },
  }));

  return (
    <div className="relative w-full max-w-[820px] mx-auto px-2 select-none">
      <h1 className="sr-only">portfolio</h1>
      <svg
        ref={svgRef}
        viewBox="0 0 905 262"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="portfolio"
      >
        <defs>
          <linearGradient id="royalInkGrad" x1="0" y1="0" x2="905" y2="262" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16327C" />
            <stop offset="50%" stopColor="#1A3A8F" />
            <stop offset="100%" stopColor="#2146A6" />
          </linearGradient>
        </defs>

        {HERO_STROKES.map((stroke, idx) => (
          <path
            key={stroke.id}
            ref={(el) => {
              pathRefs.current[idx] = el;
            }}
            d={stroke.d}
            fill="none"
            stroke="url(#royalInkGrad)"
            strokeWidth={stroke.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              opacity: 0,
            }}
          />
        ))}
      </svg>
    </div>
  );
});

export default HeroInkTitle;
