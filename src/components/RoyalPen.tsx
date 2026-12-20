"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export interface PenState {
  x: number;
  y: number;
  tilt?: number;
  lifted?: number; // 0 (touching paper) to 1 (lifted slightly)
  opacity?: number;
  scale?: number;
}

export interface RoyalPenHandle {
  update: (state: PenState) => void;
  getPosition: () => { x: number; y: number };
}

/**
 * Custom illustrated fountain pen SVG whose exact nib tip rests at (0, 0).
 * The outer fixed 0x0 wrapper uses transform-origin: 0px 0px so any
 * translate3d(x, y, 0) rotate(tilt) keeps the nib pixel-locked to (x, y).
 */
const RoyalPen = forwardRef<RoyalPenHandle>(function RoyalPen(_, ref) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<SVGGElement>(null);
  const inkTipRef = useRef<SVGCircleElement>(null);
  const posRef = useRef({ x: -300, y: -300 });

  useImperativeHandle(ref, () => ({
    update({ x, y, tilt = 0, lifted = 0, opacity = 1, scale = 1 }) {
      posRef.current.x = x;
      posRef.current.y = y;
      const el = wrapperRef.current;
      if (!el) return;

      const liftOffset = lifted * 7;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(y - liftOffset).toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${(scale + lifted * 0.04).toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);

      const shadowEl = shadowRef.current;
      if (shadowEl) {
        const sx = 3 + lifted * 9;
        const sy = 6 + lifted * 14;
        shadowEl.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
        shadowEl.setAttribute("opacity", (0.22 - lifted * 0.09).toFixed(3));
      }

      const inkEl = inkTipRef.current;
      if (inkEl) {
        inkEl.setAttribute("opacity", (Math.max(0, 1 - lifted * 1.4) * 0.85).toFixed(3));
      }
    },
    getPosition() {
      return { ...posRef.current };
    },
  }));

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="fixed left-0 top-0 pointer-events-none z-40 will-change-transform"
      style={{
        width: 0,
        height: 0,
        transformOrigin: "0px 0px",
        opacity: 0,
        transform: "translate3d(-300px, -300px, 0)",
      }}
    >
      {/*
        viewBox="0 -230 230 230" at 210x210 anchored left:0 bottom:0
        maps SVG (0, 0) to the exact wrapper origin (0, 0).
      */}
      <svg
        width="174"
        height="174"
        viewBox="0 -230 230 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <defs>
          {/* Deep royal blue lacquered barrel */}
          <linearGradient id="penBarrel" x1="0" y1="-11" x2="0" y2="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E2154" />
            <stop offset="24%" stopColor="#1E46AE" />
            <stop offset="40%" stopColor="#3562D4" />
            <stop offset="58%" stopColor="#1A3A8F" />
            <stop offset="86%" stopColor="#102561" />
            <stop offset="100%" stopColor="#09163A" />
          </linearGradient>

          {/* Glossy lacquer highlight strip */}
          <linearGradient id="penSheen" x1="0" y1="-7" x2="0" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Dark navy tapered grip section */}
          <linearGradient id="penGrip" x1="0" y1="-9" x2="0" y2="9" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E1426" />
            <stop offset="32%" stopColor="#28355C" />
            <stop offset="50%" stopColor="#1A2442" />
            <stop offset="100%" stopColor="#0B101E" />
          </linearGradient>

          {/* Brushed silver / platinum hardware */}
          <linearGradient id="penSilver" x1="0" y1="-11" x2="0" y2="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E94A0" />
            <stop offset="26%" stopColor="#F5F7FA" />
            <stop offset="48%" stopColor="#CFD4DE" />
            <stop offset="76%" stopColor="#7A8190" />
            <stop offset="100%" stopColor="#4F5562" />
          </linearGradient>

          {/* Two-tone silver & warm champagne-gold nib */}
          <linearGradient id="nibMetal" x1="0" y1="-9" x2="34" y2="9" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6E9F0" />
            <stop offset="30%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#D6DCE8" />
            <stop offset="82%" stopColor="#A6AEBD" />
            <stop offset="100%" stopColor="#7D8596" />
          </linearGradient>

          <linearGradient id="nibGold" x1="8" y1="-8" x2="36" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C99E49" />
            <stop offset="40%" stopColor="#F5DF9D" />
            <stop offset="75%" stopColor="#C2943E" />
            <stop offset="100%" stopColor="#8F6924" />
          </linearGradient>

          <filter id="penShadowBlur" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        {/* Soft cast shadow underneath the pen */}
        <g ref={shadowRef} transform="translate(3, 6)" opacity="0.2">
          <g transform="rotate(-40)" filter="url(#penShadowBlur)">
            <path
              d="M2 0 L28 -7 L38 -8 L69 -10 L196 -8.5 C211 -8.2 217 -4.5 217 0 C217 4.5 211 8.2 196 8.5 L69 10 L38 8 L28 7 Z"
              fill="#1E1C1A"
            />
          </g>
        </g>

        {/* Wet ink contact bead right under nib tip (0,0) */}
        <circle ref={inkTipRef} cx="0" cy="0" r="2.1" fill="#1A3A8F" opacity="0.85" />

        {/* Main pen body angled ~40deg upward-right like a right-handed writer */}
        <g transform="rotate(-40)">
          {/* Two-tone silver & gold nib (tip at exact 0,0) */}
          <path
            d="M0 0 C5.5 -2.6 14 -6.6 26.5 -8.8 L37 -7.4 L37 7.4 L26.5 8.8 C14 6.6 5.5 2.6 0 0 Z"
            fill="url(#nibMetal)"
            stroke="#596070"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          {/* Subtle gold scroll shoulders along outer edges */}
          <path
            d="M11 -4.4 C17 -6.8 25 -8.1 36 -7.2 L36 -4.6 C27 -5.5 19 -4.8 11 -4.4 Z"
            fill="url(#nibGold)"
            opacity="0.9"
          />
          <path
            d="M11 4.4 C17 6.8 25 8.1 36 7.2 L36 4.6 C27 5.5 19 4.8 11 4.4 Z"
            fill="url(#nibGold)"
            opacity="0.9"
          />
          {/* Delicate engraved curves on nib */}
          <path
            d="M16 -2.6 C22 -4.2 28 -4.4 33.5 -3.6"
            stroke="#7B6128"
            strokeWidth="0.55"
            opacity="0.7"
          />
          <path
            d="M16 2.6 C22 4.2 28 4.4 33.5 3.6"
            stroke="#7B6128"
            strokeWidth="0.55"
            opacity="0.7"
          />
          {/* Ink slit running from tip (0.5, 0) to breather hole */}
          <line x1="0.6" y1="0" x2="18.2" y2="0" stroke="#18233C" strokeWidth="0.85" />
          {/* Nib breather hole */}
          <circle cx="19.2" cy="0" r="1.85" fill="#18233C" />
          <circle cx="19.2" cy="0" r="0.85" fill="#1A3A8F" />
          {/* Iridium tipping point right at (0,0) */}
          <circle cx="0.6" cy="0" r="1.05" fill="#D2D8E6" stroke="#474E5E" strokeWidth="0.35" />

          {/* Tapered dark grip section */}
          <path
            d="M35.5 -7.5 C42 -7.9 47 -9.6 54 -9.8 L67 -9.8 L67 9.8 L54 9.8 C47 9.6 42 7.9 35.5 7.5 Z"
            fill="url(#penGrip)"
            stroke="#0C1222"
            strokeWidth="0.6"
          />
          {/* Fine metallic ring at nib collar */}
          <rect x="35.2" y="-7.7" width="3.2" height="15.4" rx="1" fill="url(#penSilver)" />
          {/* Subtle grip highlight */}
          <path d="M40 -5.2 L65 -6.1" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.22" />

          {/* Silver center section band */}
          <rect x="66.5" y="-10.3" width="5.2" height="20.6" rx="1.2" fill="url(#penSilver)" stroke="#5A6170" strokeWidth="0.5" />
          <line x1="69.1" y1="-10" x2="69.1" y2="10" stroke="#858D9D" strokeWidth="0.5" opacity="0.7" />

          {/* Royal blue lacquered barrel */}
          <path
            d="M71.5 -10.1 L192 -8.6 C206 -8.4 214 -5.3 216 -1.5 L216 1.5 C214 5.3 206 8.4 192 8.6 L71.5 10.1 Z"
            fill="url(#penBarrel)"
            stroke="#0A173B"
            strokeWidth="0.7"
          />

          {/* Glossy specular lacquer streak */}
          <path
            d="M76 -5.4 L196 -4.5 C203 -4.4 207 -3.2 208.5 -2 L208.5 -0.8 C206 -1.8 202 -2.4 195 -2.4 L76 -2.6 Z"
            fill="url(#penSheen)"
          />

          {/* Subtle royal cap seam & twin platinum trim bands */}
          <rect x="131" y="-9.7" width="3" height="19.4" rx="0.6" fill="url(#penSilver)" stroke="#5C6372" strokeWidth="0.4" />
          <rect x="195" y="-8.7" width="4.4" height="17.4" rx="0.8" fill="url(#penSilver)" stroke="#5C6372" strokeWidth="0.4" />

          {/* Metallic top finial dome */}
          <path
            d="M210 -6.4 C215.5 -5.4 218.5 -2.9 218.5 0 C218.5 2.9 215.5 5.4 210 6.4 Z"
            fill="url(#penSilver)"
            stroke="#596070"
            strokeWidth="0.55"
          />

          {/* Signature silver pocket clip sitting along top edge of barrel */}
          <path
            d="M142 -11.4 L197.5 -10.6 C200 -10.6 201.5 -9.5 201.5 -8.3 L197.5 -8.3 C196.8 -8.9 195 -9.1 193 -9.1 L143.5 -9.5 C139.2 -9.5 137.4 -10.6 137.4 -12 C137.4 -13.4 139.4 -14.2 142.2 -13.9 C144.2 -13.7 145.6 -12.8 145.6 -12 C145.6 -11.6 144.4 -11.4 142 -11.4 Z"
            fill="url(#penSilver)"
            stroke="#515868"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
          <line x1="145" y1="-11.3" x2="195.5" y2="-10.3" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
});

export default RoyalPen;
