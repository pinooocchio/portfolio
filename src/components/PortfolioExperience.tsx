"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import TactileProjectCard from "./TactileProjectCard";
import ConnectSection from "./ConnectSection";

function GitHubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}
import RoyalPen, { type RoyalPenHandle } from "./RoyalPen";
import HeroInkTitle, { type HeroInkTitleHandle } from "./HeroInkTitle";
import ScrollInkCanvas, { type ScrollInkCanvasHandle } from "./ScrollInkCanvas";
import { CircledNumber, HeartDoodle, ProcessDoodle } from "./HandDoodles";
import ProjectMockup from "./ProjectMockup";
import ProjectModal from "./ProjectModal";

gsap.registerPlugin(ScrollTrigger);

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function PortfolioExperience() {
  const pageRef = useRef<HTMLDivElement>(null);
  const penRef = useRef<RoyalPenHandle>(null);
  const heroTitleRef = useRef<HeroInkTitleHandle>(null);
  const scrollInkRef = useRef<ScrollInkCanvasHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [introDone, setIntroDone] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const navPillRef = useRef<HTMLSpanElement>(null);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Slide the royal-ink active pill smoothly beneath the current nav item
  const moveNavPill = useCallback((href: string) => {
    const pill = navPillRef.current;
    const btn = href ? navBtnRefs.current[href] : null;
    if (!pill) return;
    if (!btn) {
      pill.style.opacity = "0";
      return;
    }
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
    pill.style.width = `${btn.offsetWidth}px`;
    pill.style.height = `${btn.offsetHeight}px`;
  }, []);

  useEffect(() => {
    moveNavPill(activeSection);
  }, [activeSection, introDone, moveNavPill]);

  useEffect(() => {
    const ids = ["about", "process", "work", "contact"];
    const updateActive = () => {
      if (window.scrollY < 260) {
        setActiveSection("");
        return;
      }
      // Check if near page bottom -> Contact always wins
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection("#contact");
        return;
      }
      const triggerY = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    const onResize = () => {
      updateActive();
      moveNavPill(activeSection);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", onResize);
    };
  }, [activeSection, moveNavPill]);

  const scrollToSection = useCallback((selector: string) => {
    const lenis = lenisRef.current;
    if (selector === "#top") {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -40, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const container = pageRef.current;
    const pen = penRef.current;
    const heroTitle = heroTitleRef.current;
    const scrollInk = scrollInkRef.current;
    if (!container || !pen || !heroTitle || !scrollInk) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport = () => window.innerWidth < 768;

    const onHeaderScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onHeaderScroll, { passive: true });
    onHeaderScroll();

    // Helper: initialize or reveal all scroll headings & doodles
    const revealAllStatic = () => {
      heroTitle.showAllImmediately();
      scrollInk.rebuild(container, isMobileViewport());
      scrollInk.showAllImmediately();
      container.querySelectorAll<HTMLElement>(".ink-reveal-line").forEach((el) => {
        el.style.clipPath = "none";
      });
      container.querySelectorAll<SVGGeometryElement>("[data-doodle-path='true']").forEach((el) => {
        el.style.strokeDashoffset = "0";
        el.style.opacity = "1";
      });
      setIntroDone(true);
    };

    if (prefersReduced) {
      revealAllStatic();
      const rebuildReduced = () => {
        scrollInk.rebuild(container, isMobileViewport());
        scrollInk.showAllImmediately();
      };
      window.addEventListener("resize", rebuildReduced);
      return () => {
        window.removeEventListener("scroll", onHeaderScroll);
        window.removeEventListener("resize", rebuildReduced);
      };
    }

    // --- Setup Lenis smooth scrolling synced with GSAP ScrollTrigger ---
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tickerLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerLenis);
    gsap.ticker.lagSmoothing(0);

    // State shared between hero intro, handoff, and scroll loop
    let phase: "intro" | "handoff" | "scroll" = "intro";
    let targetProgress = 0; // target progress computed from real viewport Y position
    let scrollProgress = 0; // smoothly damped drawn progress [0..1]
    let lastPenX = 0;
    let smoothedTilt = 0;
    let destroyed = false;

    const penScaleForViewport = () => (isMobileViewport() ? 0.54 : 0.94);

    // Compute exact progress so the pen nib always tracks the sweet spot of the viewport
    // (works identically across horizontal coils, alternating Process sweeps, and tall mobile pages!)
    const computeTargetProgress = () => {
      const vh = window.innerHeight;
      const startY = scrollInk.getStartDocY();
      const endY = scrollInk.getEndDocY();
      if (endY <= startY) return 0;

      // Keep pen anchored at start while at the very top of Hero,
      // then track a comfortable reading line (~58% down viewport) right into Contact period
      const readingLine = isMobileViewport() ? vh * 0.62 : vh * 0.56;
      const docTargetY =
        window.scrollY <= 8 ? startY : window.scrollY + readingLine;
      return scrollInk.getProgressForDocY(docTargetY);
    };

    const rebuildPath = () => {
      scrollInk.rebuild(container, isMobileViewport());
      scrollInk.setProgress(scrollProgress);
    };

    rebuildPath();

    // Wait for fonts so Caveat/Serif metrics match real anchor positions
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (destroyed) return;
        rebuildPath();
        ScrollTrigger.refresh();
      });
    }

    // Debounced ResizeObserver to keep continuous SVG path aligned without drift
    let resizeTimer: number | null = null;
    const ro = new ResizeObserver(() => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (destroyed) return;
        rebuildPath();
        ScrollTrigger.refresh();
      }, 120);
    });
    ro.observe(container);

    // Helper to convert SVG hero coords -> viewport coords via live getScreenCTM()
    const getHeroViewportPt = (path: SVGPathElement, dist: number) => {
      const svg = heroTitle.getSvg();
      if (!svg) return null;
      const ctm = svg.getScreenCTM();
      if (!ctm) return null;
      const pt = path.getPointAtLength(dist);
      return {
        x: pt.x * ctm.a + pt.y * ctm.c + ctm.e,
        y: pt.x * ctm.b + pt.y * ctm.d + ctm.f,
      };
    };

    const updateScrollPen = () => {
      targetProgress = computeTargetProgress();
      // Smoothly damp drawn ink progress so curves & coils glide like liquid ink
      const diff = targetProgress - scrollProgress;
      if (Math.abs(diff) < 0.0004) {
        scrollProgress = targetProgress;
      } else {
        scrollProgress += diff * 0.16;
      }
      scrollInk.setProgress(scrollProgress);

      if (phase !== "scroll") return;
      const pt = scrollInk.getViewportPointAtProgress(scrollProgress);
      if (!pt) return;

      const vx = pt.x - lastPenX;
      lastPenX = pt.x;
      const targetTilt = pt.isEnd ? -2 : clamp(vx * 0.42, -3.2, 3.2);
      smoothedTilt += (targetTilt - smoothedTilt) * 0.2;

      pen.update({
        x: pt.x,
        y: pt.y,
        tilt: smoothedTilt,
        lifted: 0,
        opacity: 1,
        scale: penScaleForViewport(),
      });
    };

    // GSAP Context for automatic cleanup on unmount
    const ctx = gsap.context(() => {
      // Prepare doodles for self-drawing reveal
      const doodleGroups = gsap.utils.toArray<HTMLElement>("[data-doodle-group]");
      doodleGroups.forEach((group) => {
        const paths = Array.from(
          group.querySelectorAll<SVGGeometryElement>("[data-doodle-path='true']")
        );
        paths.forEach((p) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = `${len}`;
          p.style.strokeDashoffset = `${len}`;
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: group,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Handwritten section headings reveal (left-to-right ink clip-path)
      const headingGroups = gsap.utils.toArray<HTMLElement>("[data-ink-heading]");
      headingGroups.forEach((group) => {
        const lines = Array.from(group.querySelectorAll<HTMLElement>(".ink-reveal-line"));
        if (lines.length === 0) return;

        gsap.fromTo(
          lines,
          { clipPath: "inset(-12% 104% -16% -6%)" },
          {
            clipPath: "inset(-12% -16% -16% -6%)",
            duration: 0.62,
            ease: "power2.out",
            stagger: 0.12,
            onComplete: () => {
              lines.forEach((l) => {
                l.style.clipPath = "none";
              });
            },
            scrollTrigger: {
              trigger: group,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Whisper notes & cards subtle editorial entrance
      gsap.utils.toArray<HTMLElement>("[data-fade-up]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Project cards gentle stagger
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.06,
            scrollTrigger: {
              trigger: "#work-grid",
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // Main continuous ScrollTrigger refreshes targetProgress smoothly (driven by Y-lookup table on ticker)
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "max",
        onUpdate: () => {
          targetProgress = computeTargetProgress();
        },
      });
    }, container);

    // Keep pen glued to the ink path during Lenis inertial frames & resize
    gsap.ticker.add(updateScrollPen);

    // --- Phase 1: Hero Calligraphy Intro (~2.0s) ---
    heroTitle.resetStrokes();
    const strokes = heroTitle.getStrokes();
    const handoffProxy = { t: 0 };
    let introTl: gsap.core.Timeline | null = null;
    let handoffTween: gsap.core.Tween | null = null;

    const startHandoff = () => {
      if (destroyed || phase !== "intro") return;
      phase = "handoff";
      setIntroDone(true);

      const from = pen.getPosition();
      const targetPt = scrollInk.getViewportPointAtProgress(scrollProgress);
      if (!targetPt) {
        phase = "scroll";
        return;
      }

      handoffTween = gsap.to(handoffProxy, {
        t: 1,
        duration: 0.52,
        ease: "power2.inOut",
        onUpdate: () => {
          const t = handoffProxy.t;
          const liveTarget = scrollInk.getViewportPointAtProgress(scrollProgress) ?? targetPt;
          const nx = from.x + (liveTarget.x - from.x) * t;
          const ny = from.y + (liveTarget.y - from.y) * t;
          const lift = Math.sin(t * Math.PI); // lifts cleanly between hero & scroll line
          const vx = nx - lastPenX;
          lastPenX = nx;
          smoothedTilt += (clamp(vx * 0.25, -3, 3) - smoothedTilt) * 0.2;

          pen.update({
            x: nx,
            y: ny,
            tilt: smoothedTilt,
            lifted: lift * 0.9,
            opacity: 1,
            scale: penScaleForViewport(),
          });
        },
        onComplete: () => {
          phase = "scroll";
          updateScrollPen();
        },
      });
    };

    // If user already scrolled before intro completes, finish cleanly and hand off
    const onEarlyScroll = () => {
      if (phase === "intro" && window.scrollY > 14) {
        introTl?.progress(1);
      }
    };
    window.addEventListener("scroll", onEarlyScroll, { passive: true });

    // Place pen at start of hero stroke 0 right away
    if (strokes.length > 0) {
      const startPt = getHeroViewportPt(strokes[0].path, 0);
      if (startPt) {
        lastPenX = startPt.x;
        pen.update({
          x: startPt.x,
          y: startPt.y,
          tilt: 0,
          lifted: 0.4,
          opacity: 1,
          scale: penScaleForViewport(),
        });
      }
    }

    introTl = gsap.timeline({
      delay: 0.08,
      onComplete: startHandoff,
    });

    const totalIntroDuration = 1.72;

    strokes.forEach((stroke, idx) => {
      const strokeDuration = totalIntroDuration * stroke.weight;

      // Tiny pen lift glide between disconnected strokes (t-crossbar, i-dot)
      if (idx > 0) {
        const prevStroke = strokes[idx - 1];
        const liftObj = { u: 0 };
        introTl!.to(liftObj, {
          u: 1,
          duration: 0.08,
          ease: "power1.inOut",
          onUpdate: () => {
            const pA = getHeroViewportPt(prevStroke.path, prevStroke.length);
            const pB = getHeroViewportPt(stroke.path, 0);
            if (!pA || !pB) return;
            const u = liftObj.u;
            const nx = pA.x + (pB.x - pA.x) * u;
            const ny = pA.y + (pB.y - pA.y) * u;
            const lift = Math.sin(u * Math.PI);
            const vx = nx - lastPenX;
            lastPenX = nx;
            smoothedTilt += (clamp(vx * 0.25, -3, 3) - smoothedTilt) * 0.25;
            pen.update({
              x: nx,
              y: ny,
              tilt: smoothedTilt,
              lifted: lift,
              opacity: 1,
              scale: penScaleForViewport(),
            });
          },
        });
      }

      const drawObj = { p: 0 };
      introTl!.to(drawObj, {
        p: 1,
        duration: strokeDuration,
        ease: idx === 0 ? easeInOutQuad : easeOutCubic,
        onUpdate: () => {
          const dist = drawObj.p * stroke.length;
          stroke.path.style.strokeDashoffset = `${(stroke.length - dist).toFixed(2)}`;
          const pt = getHeroViewportPt(stroke.path, dist);
          if (!pt) return;
          const vx = pt.x - lastPenX;
          lastPenX = pt.x;
          smoothedTilt += (clamp(vx * 0.45, -3.2, 3.2) - smoothedTilt) * 0.22;
          pen.update({
            x: pt.x,
            y: pt.y,
            tilt: smoothedTilt,
            lifted: 0,
            opacity: 1,
            scale: penScaleForViewport(),
          });
        },
      });
    });

    return () => {
      destroyed = true;
      window.removeEventListener("scroll", onHeaderScroll);
      window.removeEventListener("scroll", onEarlyScroll);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      ro.disconnect();
      introTl?.kill();
      handoffTween?.kill();
      gsap.ticker.remove(tickerLenis);
      gsap.ticker.remove(updateScrollPen);
      ctx.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div ref={pageRef} id="top" className="relative min-h-screen bg-[#F7F5F0] overflow-x-clip">
      {/* The single Royal Fountain Pen controlled seamlessly from intro -> scroll */}
      <RoyalPen ref={penRef} />

      {/* Continuous Scroll-Linked SVG Ink Path overlay behind interactive content */}
      <ScrollInkCanvas ref={scrollInkRef} />

      {/* Sticky Top Navigation Bar (hidden until the 2s hero pen intro completes) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[opacity,transform,background-color,border-color] duration-500 ease-out ${
          introDone
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        } ${
          scrolled
            ? "bg-[#F7F5F0]/88 backdrop-blur-md border-b border-[#E2DDD4]/75"
            : "bg-[#F7F5F0]/60 backdrop-blur-xs border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            translate="no"
            onClick={() => scrollToSection("#top")}
            className="text-[18px] font-bold tracking-tight text-[#18181B] hover:text-[#1A3A8F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] rounded-sm transition-colors cursor-pointer"
          >
            {portfolioData.wordmark}
          </button>

          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => moveNavPill(activeSection)}
            className="relative hidden md:flex items-center gap-1 rounded-full bg-white/55 border border-[#E2DDD4]/70 p-1"
          >
            {/* Sliding active pill (inspired by VengeanceUI notch nav / Animate UI tabs) */}
            <span
              ref={navPillRef}
              aria-hidden="true"
              className="pointer-events-none rounded-full bg-[#1A3A8F]/10 border border-[#1A3A8F]/20 opacity-0 transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 0,
                height: 0,
              }}
            />
            {portfolioData.nav.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <button
                  key={item.href}
                  ref={(el) => {
                    navBtnRefs.current[item.href] = el;
                  }}
                  type="button"
                  onMouseEnter={() => moveNavPill(item.href)}
                  onFocus={() => moveNavPill(item.href)}
                  onClick={() => scrollToSection(item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 px-4 py-1.5 rounded-full text-[13.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 transition-colors cursor-pointer ${
                    isActive ? "text-[#1A3A8F]" : "text-[#6B6862] hover:text-[#18181B]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="group inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#18181B] text-white text-[13px] font-medium hover:bg-[#1A3A8F] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] transition-[background-color,transform] cursor-pointer"
          >
            Say hello
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Editorial Content */}
      <main id="main-content" tabIndex={-1} className="relative z-20 outline-none">
        {/* ==================== 1. HERO SECTION ==================== */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 pt-24 pb-20 text-center">
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
            {/* Small handwritten eyebrow */}
            <p
              className={`font-hand text-[26px] sm:text-[30px] text-[#1A3A8F] leading-none mb-2 sm:mb-3 transition-[opacity,transform] duration-500 ease-out ${
                introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              {portfolioData.hero.eyebrow}
            </p>

            {/* Giant hand-crafted SVG calligraphy headline drawn live on mount */}
            <div className="w-full my-1 sm:my-2">
              <HeroInkTitle ref={heroTitleRef} />
            </div>

            {/* Editorial serif subheadline */}
            <h2
              className={`font-serif font-medium text-[30px] sm:text-[42px] md:text-[48px] leading-[1.1] tracking-[-0.015em] text-[#18181B] max-w-[680px] mt-2 sm:mt-4 text-balance transition-[opacity,transform] duration-500 ease-out ${
                introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: introDone ? "90ms" : "0ms" }}
            >
              {portfolioData.hero.subheadline}
            </h2>

            {/* Short 2-line muted description */}
            <p
              className={`font-josefin text-[15.5px] sm:text-[17px] leading-relaxed text-[#6B6862] max-w-[500px] mt-4 text-pretty transition-[opacity,transform] duration-500 ease-out ${
                introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: introDone ? "170ms" : "0ms" }}
            >
              {portfolioData.hero.description}
            </p>

            {/* Two centered pill CTA buttons */}
            <div
              className={`flex flex-wrap items-center justify-center gap-3 mt-8 transition-[opacity,transform] duration-500 ease-out ${
                introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
              style={{ transitionDelay: introDone ? "250ms" : "0ms" }}
            >
              <button
                type="button"
                onClick={() => scrollToSection("#work")}
                className="px-6 py-3 rounded-full bg-[#18181B] text-white text-[14px] font-medium hover:bg-[#1A3A8F] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] transition-[background-color,transform] cursor-pointer editorial-shadow"
              >
                {portfolioData.hero.primaryCta}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="px-6 py-3 rounded-full bg-[#FCFBF8] border border-[#E2DDD4] text-[#18181B] text-[14px] font-medium hover:bg-[#1A3A8F]/[0.04] hover:border-[#1A3A8F]/50 hover:text-[#1A3A8F] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] transition-[color,background-color,border-color,transform] cursor-pointer"
              >
                {portfolioData.hero.secondaryCta}
              </button>
            </div>

            {/* Scroll cue + ink path start anchor shifted cleanly into open paper space below/right of buttons */}
            <div className="relative w-full h-24 mt-8 flex flex-col items-center justify-start">
              <button
                type="button"
                onClick={() => scrollToSection("#about")}
                aria-label="Scroll to About section"
                className={`mt-2 inline-flex flex-col items-center gap-1 text-[#6B6862] hover:text-[#1A3A8F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] rounded-md px-2 py-1 transition-[opacity,transform,color] duration-500 ease-out cursor-pointer ${
                  introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
                style={{ transitionDelay: introDone ? "350ms" : "0ms" }}
              >
                <span className="text-[10.5px] uppercase tracking-[0.2em]">Scroll</span>
                <ArrowDown className="w-3.5 h-3.5 animate-cue-bob" aria-hidden="true" />
              </button>
              <span
                data-ink-anchor="hero-start"
                aria-hidden="true"
                className="absolute bottom-0 left-[66%] md:left-[72%] w-2 h-2 rounded-full pointer-events-none opacity-0"
              />
            </div>
          </div>

          {/* Left-side spring anchor & whisper note */}
          <div className="w-full max-w-5xl mx-auto mt-10 sm:mt-16 flex items-center justify-start pl-8 md:pl-16">
            <span
              data-ink-anchor="hero-spring"
              aria-hidden="true"
              className="w-2 h-2 pointer-events-none opacity-0 shrink-0"
            />
            <p
              data-fade-up="true"
              className="font-hand text-[20px] sm:text-[23px] text-[#6B6862] -rotate-2 ml-4 sm:ml-24 select-none"
            >
              {portfolioData.hero.whisperNote}
            </p>
          </div>
        </section>

        {/* ==================== 2. ABOUT SECTION ==================== */}
        <section
          id="about"
          className="relative py-28 sm:py-36 px-8 sm:px-10"
        >
          <div className="max-w-5xl mx-auto relative">
            {/* Desktop anchor on right margin */}
            <span
              data-ink-anchor="about-lead"
              aria-hidden="true"
              className="hidden md:block absolute right-4 top-8 w-2 h-2 opacity-0 pointer-events-none"
            />

            <div className="max-w-2xl pl-4 pr-2 md:px-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6862] mb-5">
                {portfolioData.about.label}
              </p>

              <h2
                data-ink-heading="true"
                className="font-hand text-[44px] sm:text-[64px] md:text-[74px] font-medium leading-[1.02] text-[#1A3A8F] mb-8"
              >
                {portfolioData.about.headlineLines.map((line) => (
                  <span key={line} className="ink-reveal-line">
                    {line}
                  </span>
                ))}
              </h2>

              <p
                data-fade-up="true"
                className={`font-josefin text-[16.5px] sm:text-[18.5px] leading-[1.72] text-[#4E4C47] max-w-[58ch] ${
                  portfolioData.about.skills.length > 0 ? "mb-9" : ""
                }`}
              >
                {portfolioData.about.bio}
              </p>

              {portfolioData.about.skills.length > 0 && (
                <div data-fade-up="true" className="flex flex-wrap gap-2.5">
                  {portfolioData.about.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-1.5 rounded-full bg-[#FCFBF8] border border-[#DCD7CE] text-[13px] font-medium text-[#3B3935] hover:border-[#1A3A8F]/60 hover:text-[#1A3A8F] transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Exiting anchor below skill pills */}
            <div className="mt-16 flex justify-center md:justify-end md:pr-24">
              <span
                data-ink-anchor="about-end"
                aria-hidden="true"
                className="w-2 h-2 opacity-0 pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* ==================== 3. PROCESS SECTION ==================== */}
        <section
          id="process"
          className="relative py-28 sm:py-36 px-8 sm:px-10"
        >
          <div className="max-w-5xl mx-auto relative">
            {/* Anchor guiding scroll path along right margin clear of "Talk, sketch, build, launch." */}
            <span
              data-ink-anchor="process-lead"
              aria-hidden="true"
              className="hidden md:block absolute right-0 top-12 w-2 h-2 opacity-0 pointer-events-none"
            />
            <div className="pl-4 md:pl-0 mb-20 sm:mb-28 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6862] mb-5">
                {portfolioData.process.label}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <h2
                  data-ink-heading="true"
                  className="font-hand text-[48px] sm:text-[62px] md:text-[70px] font-medium leading-[1.02] text-[#1A3A8F]"
                >
                  <span className="ink-reveal-line">{portfolioData.process.headline}</span>
                </h2>
                <div data-doodle-group="true" className="inline-block -mt-1">
                  <HeartDoodle className="w-9 h-9 sm:w-11 sm:h-11" />
                </div>
              </div>
            </div>

            {/* 4-Step Winding Timeline (alternating left / right on desktop) */}
            <div className="space-y-24 sm:space-y-32 pl-4 md:pl-0">
              {portfolioData.process.steps.map((step) => {
                const isRight = step.side === "right";
                return (
                  <div
                    key={step.number}
                    className={`relative grid grid-cols-1 md:grid-cols-12 items-center gap-8 ${
                      isRight ? "md:text-left" : ""
                    }`}
                  >
                    {/* Center corridor anchor kept strictly inside the open gutter between text & doodle */}
                    <span
                      data-ink-anchor={`process-${step.number}`}
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-2 h-2 opacity-0 pointer-events-none ${
                        isRight ? "left-[45%]" : "left-[52%]"
                      }`}
                    />

                    {/* Text block */}
                    <div
                      data-fade-up="true"
                      className={`md:col-span-4 ${
                        isRight ? "md:col-start-9 md:order-2" : "md:col-start-1 md:order-1"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 mb-2.5">
                        <div data-doodle-group="true">
                          <CircledNumber value={step.number} />
                        </div>
                        <h3 className="font-hand text-[42px] sm:text-[48px] font-medium leading-none text-[#1A3A8F]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-[15px] leading-relaxed text-[#5A5854] pl-[50px]">
                        {step.description}
                      </p>
                    </div>

                    {/* Minimalist self-drawing doodle */}
                    <div
                      data-doodle-group="true"
                      className={`md:col-span-4 flex ${
                        isRight
                          ? "md:col-start-1 md:order-1 md:justify-end pl-[50px] md:pl-0"
                          : "md:col-start-9 md:order-2 md:justify-start pl-[50px] md:pl-0"
                      }`}
                    >
                      <ProcessDoodle
                        type={step.doodle}
                        className="w-[104px] sm:w-[124px] h-auto"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== 4. SELECTED WORK SECTION ==================== */}
        <section
          id="work"
          className="relative py-28 sm:py-36 px-8 sm:px-10"
        >
          <div className="max-w-6xl mx-auto relative">
            {/* Anchor guiding scroll path smoothly down right margin outside cards */}
            <span
              data-ink-anchor="work-lead"
              aria-hidden="true"
              className="hidden md:block absolute -right-2 lg:right-0 top-12 w-2 h-2 opacity-0 pointer-events-none"
            />

            <div className="pl-4 md:pl-0 mb-12 sm:mb-14 lg:pr-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6862] mb-5">
                {portfolioData.work.label}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <h2
                  data-ink-heading="true"
                  className="font-hand text-[52px] sm:text-[66px] md:text-[74px] font-medium leading-[1.0] text-[#1A3A8F]"
                >
                  <span className="ink-reveal-line">{portfolioData.work.headline}</span>
                </h2>
                <a
                  href="https://github.com/pinooocchio?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#6B6862] hover:text-[#1A3A8F] underline underline-offset-4 decoration-[#D4CEC2] hover:decoration-[#1A3A8F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 rounded-sm transition-colors self-start sm:self-end pb-1"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 3-Column Clean Editorial Grid */}
            <div
              id="work-grid"
              className="relative z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pl-4 md:pl-0 lg:pr-10"
            >
              {portfolioData.work.projects.map((project) => (
                <TactileProjectCard
                  key={project.id}
                  className="group flex flex-col rounded-2xl bg-[#FCFBF8] border border-[#DFD8CA] overflow-hidden editorial-shadow hover:editorial-shadow-hover hover:border-[#C8BFAF] transition-[transform,box-shadow,border-color] duration-200 ease-out"
                >
                  {/* 16:10 cream-paper framed preview */}
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5DFD3]">
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <ProjectMockup variant={project.mockup} />
                    </div>
                  </div>

                  {/* Minimal card body: Title + icons + 1 crisp line */}
                  <div className="p-5 sm:p-6 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-hand text-[32px] leading-none text-[#1A3A8F] group-hover:text-[#142D70] transition-colors">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left after:content-[''] after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 rounded-sm cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <span className="relative z-10 inline-flex items-center gap-0.5 text-[#6B6862] shrink-0">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#F3EFE6] hover:text-[#18181B] active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 transition-[color,background-color,transform]"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                        </a>
                        {project.liveUrl !== project.githubUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live link`}
                            className="group/ext inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#F3EFE6] hover:text-[#1A3A8F] active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 transition-[color,background-color,transform]"
                          >
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" aria-hidden="true" />
                          </a>
                        )}
                      </span>
                    </div>

                    <p className="text-[14px] leading-relaxed text-[#5A5854]">
                      {project.tagline}
                    </p>
                  </div>
                </TactileProjectCard>
              ))}
            </div>

            {/* Winding ink loop anchor & subtle whisper note */}
            <div className="mt-20 sm:mt-24 flex items-center justify-center gap-4">
              <span
                data-ink-anchor="work-after"
                aria-hidden="true"
                className="w-2 h-2 opacity-0 pointer-events-none"
              />
              <p
                data-fade-up="true"
                className="font-hand text-[22px] text-[#6B6862] -rotate-1 pl-4 select-none"
              >
                {portfolioData.work.afterNote}
              </p>
            </div>
          </div>
        </section>

        {/* ==================== 5. CONNECT SECTION & FOOTER ==================== */}
        <ConnectSection onScrollTop={() => scrollToSection("#top")} />
      </main>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
