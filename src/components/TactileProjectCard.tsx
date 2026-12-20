"use client";

import { useRef, type ReactNode } from "react";

interface TactileProjectCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle paper-tactile perspective tilt + soft warm sheen inspired by
 * VengeanceUI interactive cards. Pure DOM transforms (zero re-renders),
 * strictly desktop fine-pointer only, and disabled under prefers-reduced-motion.
 */
export default function TactileProjectCard({
  children,
  className = "",
}: TactileProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canTilt()) return;
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 4.5; // gentle ±2.25deg paper tilt
    const ry = (px - 0.5) * 4.5;

    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;

    const sheen = sheenRef.current;
    if (sheen) {
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(26, 58, 143, 0.06), transparent 68%)`;
    }
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = "";
    }
    const sheen = sheenRef.current;
    if (sheen) {
      sheen.style.opacity = "0";
    }
  };

  return (
    <article
      ref={cardRef}
      data-project-card="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Subtle royal-ink sheen following cursor */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300"
      />
      {children}
    </article>
  );
}
