"use client";

import type { ProcessDoodleKey } from "@/data/portfolio";

/**
 * Hand-drawn circled number badge for Process timeline steps.
 */
export function CircledNumber({ value }: { value: string }) {
  return (
    <span className="relative inline-flex items-center justify-center w-9 h-9 shrink-0 select-none">
      <svg
        viewBox="0 0 42 42"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          data-doodle-path="true"
          d="M 22 4 C 33 3.5, 39 11.5, 38 22 C 37 32.5, 29 38.5, 19.5 38 C 10 37.5, 4 30, 4.5 20.5 C 5 10.5, 12.5 3.5, 24.5 5.5"
          stroke="#1A3A8F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-hand text-[22px] font-semibold text-[#1A3A8F] leading-none absolute">
        {value}
      </span>
    </span>
  );
}

/**
 * Small hand-drawn heart beside the Process headline.
 */
export function HeartDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        data-doodle-path="true"
        d="M 22 33 C 17 28, 6 21, 7 12.5 C 7.8 6.8, 13 4.5, 17.5 7 C 20 8.4, 21.5 11, 22 13 C 22.8 10.4, 25 7.4, 28 6.5 C 32.8 5, 37.4 8.2, 37.2 13.8 C 36.8 21.8, 26.8 27.6, 21.8 33.4"
        stroke="#1A3A8F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Minimalist self-drawing line-art doodles for each Process step.
 */
export function ProcessDoodle({
  type,
  className = "",
}: {
  type: ProcessDoodleKey;
  className?: string;
}) {
  if (type === "talk") {
    return (
      <svg viewBox="0 0 116 86" fill="none" className={className} aria-hidden="true">
        {/* Back smaller speech bubble */}
        <path
          data-doodle-path="true"
          d="M 52 16 C 72 12, 98 14, 102 29 C 105 42, 94 50, 78 51 L 76 62 L 66 51 C 59 51, 52 49, 49 46"
          stroke="#5A5854"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Primary speech bubble */}
        <path
          data-doodle-path="true"
          d="M 12 36 C 12 20, 28 16, 48 18 C 68 20, 74 30, 73 43 C 72 56, 56 62, 36 60 L 22 72 L 24 58 C 15 54, 12 46, 12 36 Z"
          stroke="#1A3A8F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Little dialogue lines inside */}
        <path
          data-doodle-path="true"
          d="M 27 34 C 36 33, 47 33, 56 34"
          stroke="#5A5854"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          data-doodle-path="true"
          d="M 27 44 C 34 43.5, 42 44, 48 44"
          stroke="#5A5854"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "sketch") {
    return (
      <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden="true">
        {/* Hand-drawn wireframe card */}
        <path
          data-doodle-path="true"
          d="M 14 20 C 34 18, 60 19, 82 20 C 83 36, 82 54, 81 70 C 58 72, 34 71, 13 69 C 12 52, 13 35, 14 20 Z"
          stroke="#5A5854"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Wireframe blocks inside */}
        <path
          data-doodle-path="true"
          d="M 21 29 L 69 29"
          stroke="#5A5854"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          data-doodle-path="true"
          d="M 21 38 C 30 38, 38 38, 43 38 C 43 46, 43 52, 43 60 C 35 60, 28 60, 21 60 Z"
          stroke="#5A5854"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-doodle-path="true"
          d="M 51 41 L 72 41 M 51 49 L 68 49 M 51 57 L 64 57"
          stroke="#5A5854"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Diagonal pencil resting over the wireframe */}
        <path
          data-doodle-path="true"
          d="M 60 58 L 96 14 L 105 21 L 69 65 L 55 70 Z"
          stroke="#1A3A8F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-doodle-path="true"
          d="M 88 24 L 97 31"
          stroke="#1A3A8F"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "build") {
    return (
      <svg viewBox="0 0 124 88" fill="none" className={className} aria-hidden="true">
        {/* Browser / code window outline */}
        <path
          data-doodle-path="true"
          d="M 14 18 C 42 16, 78 16, 108 18 C 110 38, 109 56, 107 72 C 76 74, 42 74, 15 72 C 13 54, 13 36, 14 18 Z"
          stroke="#5A5854"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Top bar line */}
        <path
          data-doodle-path="true"
          d="M 14 31 C 46 30, 78 30, 108 31"
          stroke="#5A5854"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Three window dots */}
        <circle data-doodle-path="true" cx="25" cy="24" r="1.8" stroke="#5A5854" strokeWidth="1.2" />
        <circle data-doodle-path="true" cx="34" cy="24" r="1.8" stroke="#5A5854" strokeWidth="1.2" />
        <circle data-doodle-path="true" cx="43" cy="24" r="1.8" stroke="#5A5854" strokeWidth="1.2" />
        {/* Code brackets </> */}
        <path
          data-doodle-path="true"
          d="M 42 44 L 31 52 L 42 60"
          stroke="#1A3A8F"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          data-doodle-path="true"
          d="M 65 41 L 56 63"
          stroke="#1A3A8F"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          data-doodle-path="true"
          d="M 79 44 L 90 52 L 79 60"
          stroke="#1A3A8F"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // launch (rocket)
  return (
    <svg viewBox="0 0 116 94" fill="none" className={className} aria-hidden="true">
      {/* Rocket body tilted up-right */}
      <path
        data-doodle-path="true"
        d="M 46 58 C 52 38, 69 20, 92 14 C 91 36, 77 56, 56 66 Z"
        stroke="#1A3A8F"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Porthole */}
      <circle
        data-doodle-path="true"
        cx="72"
        cy="36"
        r="6"
        stroke="#1A3A8F"
        strokeWidth="1.4"
      />
      {/* Left & right fins */}
      <path
        data-doodle-path="true"
        d="M 54 44 L 39 46 L 47 58"
        stroke="#5A5854"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-doodle-path="true"
        d="M 69 57 L 69 72 L 56 65"
        stroke="#5A5854"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Exhaust swoosh & tiny puff */}
      <path
        data-doodle-path="true"
        d="M 48 63 C 38 69, 31 74, 24 80"
        stroke="#5A5854"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        data-doodle-path="true"
        d="M 42 58 C 35 61, 29 66, 22 69"
        stroke="#5A5854"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        data-doodle-path="true"
        d="M 53 70 C 48 76, 44 82, 39 86"
        stroke="#5A5854"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Tiny sparkle star */}
      <path
        data-doodle-path="true"
        d="M 28 30 L 28 40 M 23 35 L 33 35"
        stroke="#1A3A8F"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
