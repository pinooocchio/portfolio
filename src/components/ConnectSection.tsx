"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ChannelRow {
  num: string;
  label: string;
  handle: string;
  href: string;
  copyValue?: string;
}

const CHANNELS: ChannelRow[] = [
  {
    num: "01",
    label: "GitHub",
    handle: "github.com/pinooocchio",
    href: "https://github.com/pinooocchio",
  },
  {
    num: "02",
    label: "LinkedIn",
    handle: "in/owarashad-iqbal",
    href: "https://www.linkedin.com/in/owarashad-iqbal-709b473a1",
  },
  {
    num: "03",
    label: "Discord",
    handle: "pinocchio.sad",
    href: "https://discord.com/users/pinocchio.sad",
    copyValue: "pinocchio.sad",
  },
  {
    num: "04",
    label: "Email",
    handle: portfolioData.email,
    href: `mailto:${portfolioData.email}`,
    copyValue: portfolioData.email,
  },
  {
    num: "05",
    label: "Monkeytype",
    handle: "profile/pinocchio12",
    href: "https://monkeytype.com/profile/pinocchio12",
  },
  {
    num: "06",
    label: "Codeforces",
    handle: "profile/Pinocchioo",
    href: "https://codeforces.com/profile/Pinocchioo",
  },
];

interface ConnectSectionProps {
  onScrollTop: () => void;
}

/**
 * 2-column Connect section adapted seamlessly to the "Royal Fountain Pen
 * on Cream Paper" theme, enhanced with:
 * - GSAP ScrollTrigger staggered ink entrance & hairline draw-in
 * - Sliding royal-ink hover band tracking across rows (zero box blink)
 * - Self-drawing royal-blue underline, label nudge, morphing Copy -> Check
 * - Full prefers-reduced-motion support
 */
export default function ConnectSection({ onScrollTop }: ConnectSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const hoverBandRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [draftOpened, setDraftOpened] = useState(false);

  // GSAP scroll-triggered ink draw-in for the hairline rule, dot, and 01-06 rows
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const rule = section.querySelector<HTMLElement>("[data-connect-rule]");
      const dot = section.querySelector<HTMLElement>("[data-connect-dot]");
      const rows = gsap.utils.toArray<HTMLElement>("[data-connect-row]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: listRef.current ?? section,
          start: "top 86%",
          once: true,
        },
      });

      if (dot) {
        tl.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.32, ease: "back.out(2.2)" }
        );
      }

      if (rule) {
        tl.fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power3.out" },
          "-=0.18"
        );
      }

      if (rows.length > 0) {
        tl.fromTo(
          rows,
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.42,
            stagger: 0.055,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Glide the subtle royal-ink hover highlight band smoothly between rows
  const moveHoverBand = (idx: number | null) => {
    const band = hoverBandRef.current;
    if (!band) return;
    if (idx === null) {
      band.style.opacity = "0";
      return;
    }
    const row = rowRefs.current[idx];
    if (!row) return;
    band.style.opacity = "1";
    band.style.transform = `translate3d(0, ${row.offsetTop}px, 0)`;
    band.style.height = `${row.offsetHeight}px`;
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setError("Please fill in your name, email, and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address so I can reply.");
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`Note from ${cleanName} (via portfolio)`);
    const body = encodeURIComponent(
      `${cleanMsg}\n\n— ${cleanName}\n${cleanEmail}`
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative pt-28 sm:pt-36 pb-12 px-8 sm:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start pl-4 md:pl-0">
          {/* LEFT COLUMN: Editorial heading + animated numbered social channels */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B6862] mb-4">
              CONNECT
            </p>

            <h2
              data-ink-heading="true"
              className="font-hand text-[50px] sm:text-[64px] md:text-[70px] font-medium leading-[0.98] text-[#1A3A8F] mb-5"
            >
              <span className="ink-reveal-line">Find me across</span>
              <span className="ink-reveal-line">
                the network.
                <span
                  data-ink-anchor="contact-rest"
                  aria-hidden="true"
                  className="inline-block w-3 h-3 ml-1 align-baseline opacity-0 pointer-events-none"
                />
              </span>
            </h2>

            <p className="text-[15px] leading-relaxed text-[#5A5854] max-w-[46ch] mb-8 text-pretty">
              Open to frontend collaborations, side projects, and casual chats.
            </p>

            {/* Editorial hairline rule with royal-blue ink dot (draws in on scroll) */}
            <div className="flex items-center gap-3 mb-2">
              <span
                data-connect-dot="true"
                className="w-1.5 h-1.5 rounded-full bg-[#1A3A8F] shrink-0"
                aria-hidden="true"
              />
              <div
                data-connect-rule="true"
                className="h-px flex-1 bg-[#E2DDD4] origin-left"
                aria-hidden="true"
              />
            </div>

            {/* Numbered channel rows with sliding royal-ink wash + self-drawing underline */}
            <ul
              ref={listRef}
              onMouseLeave={() => moveHoverBand(null)}
              className="relative divide-y divide-[#E4DED3] border-b border-[#E4DED3]"
            >
              {/* Liquid floating hover wash following the hovered row */}
              <div
                ref={hoverBandRef}
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -right-3 top-0 rounded-xl bg-[#1A3A8F]/[0.045] opacity-0 transition-[transform,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ height: 0 }}
              />

              {CHANNELS.map((ch, idx) => {
                const isCopied = copiedId === ch.num;
                const isMail = ch.href.startsWith("mailto:");
                return (
                  <li
                    key={ch.num}
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    data-connect-row="true"
                    onMouseEnter={() => moveHoverBand(idx)}
                    onFocus={() => moveHoverBand(idx)}
                    className="group relative flex items-center justify-between gap-3 py-4"
                  >
                    {/* Self-drawing royal-blue ink underline sweeping left-to-right on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-3 -right-3 bottom-0 h-[1.5px] bg-[#1A3A8F]/65 origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />

                    <a
                      href={ch.href}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      className="relative z-10 flex items-start sm:items-baseline gap-3 sm:gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 rounded-sm"
                    >
                      <span className="font-mono text-[11px] font-medium text-[#1A3A8F] tabular-nums shrink-0 pt-0.5 sm:pt-0 transition-transform duration-200 group-hover:scale-110">
                        {ch.num}
                      </span>
                      <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 min-w-0 flex-1">
                        <span className="text-[15px] font-semibold text-[#18181B] group-hover:text-[#1A3A8F] transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 shrink-0 leading-tight">
                          {ch.label}
                        </span>
                        <span
                          translate="no"
                          className="font-mono text-[11.5px] sm:text-[12px] text-[#6B6862] group-hover:text-[#3F3E3B] break-all sm:truncate leading-snug transition-[color,transform] duration-200 ease-out group-hover:translate-x-1"
                        >
                          {ch.handle}
                        </span>
                      </span>
                    </a>

                    <div className="relative z-10 flex items-center gap-2 shrink-0">
                      {ch.copyValue && (
                        <button
                          type="button"
                          onClick={() => handleCopy(ch.num, ch.copyValue!)}
                          aria-label={`Copy ${ch.label}: ${ch.copyValue}`}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11.5px] font-medium active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 transition-[color,background-color,border-color,transform] cursor-pointer ${
                            isCopied
                              ? "bg-[#1A3A8F] border-[#1A3A8F] text-white scale-[1.04]"
                              : "bg-[#FCFBF8] border-[#DFD8CA] text-[#5A5854] hover:border-[#1A3A8F]/55 hover:text-[#1A3A8F]"
                          }`}
                        >
                          <span className="relative inline-flex items-center justify-center w-3 h-3" aria-hidden="true">
                            <Copy
                              className={`w-3 h-3 absolute transition-[opacity,transform] duration-200 ${
                                isCopied ? "opacity-0 scale-50" : "opacity-100 scale-100"
                              }`}
                            />
                            <Check
                              className={`w-3 h-3 absolute transition-[opacity,transform] duration-200 ${
                                isCopied ? "opacity-100 scale-100" : "opacity-0 scale-50"
                              }`}
                            />
                          </span>
                          <span>{isCopied ? "Copied" : "Copy"}</span>
                        </button>
                      )}
                      <a
                        href={ch.href}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noopener noreferrer"}
                        aria-label={`Open ${ch.label}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#6B6862] group-hover:text-[#1A3A8F] hover:bg-[#1A3A8F]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 transition-[color,background-color]"
                      >
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT COLUMN: Tactile "Send a direct note" stationery card */}
          <div className="lg:col-span-5 lg:col-start-8 relative z-20">
            <div className="rounded-2xl bg-[#FAF8F3] border border-[#E2DDD4] p-7 sm:p-8 editorial-shadow">
              <div className="mb-6">
                <h3 className="font-hand text-[40px] leading-none text-[#1A3A8F] mb-2.5">
                  Send a direct note
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#5A5854]">
                  Have a project, collaboration idea, or question? Leave a note here or email{" "}
                  <a
                    href={`mailto:${portfolioData.email}`}
                    translate="no"
                    className="text-[#1A3A8F] font-medium underline underline-offset-4 decoration-[#1A3A8F]/35 hover:decoration-[#1A3A8F] transition-colors"
                  >
                    {portfolioData.email}
                  </a>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="note-name"
                    className="block text-[12px] font-medium text-[#4A4843] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="note-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                      if (draftOpened) setDraftOpened(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#F7F5F0] border border-[#DDD6C8] px-3.5 py-2.5 text-[14px] text-[#18181B] placeholder:text-[#8E897F] focus:outline-none focus:bg-[#FCFBF8] focus:border-[#1A3A8F]/70 focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/20 transition-[background-color,border-color,box-shadow]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="note-email"
                    className="block text-[12px] font-medium text-[#4A4843] mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="note-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                      if (draftOpened) setDraftOpened(false);
                    }}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-[#F7F5F0] border border-[#DDD6C8] px-3.5 py-2.5 text-[14px] text-[#18181B] placeholder:text-[#8E897F] focus:outline-none focus:bg-[#FCFBF8] focus:border-[#1A3A8F]/70 focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/20 transition-[background-color,border-color,box-shadow]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="note-message"
                    className="block text-[12px] font-medium text-[#4A4843] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="note-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                      if (draftOpened) setDraftOpened(false);
                    }}
                    placeholder="Tell me what you're building or working on…"
                    className="w-full resize-y rounded-xl bg-[#F7F5F0] border border-[#DDD6C8] px-3.5 py-2.5 text-[14px] text-[#18181B] placeholder:text-[#8E897F] focus:outline-none focus:bg-[#FCFBF8] focus:border-[#1A3A8F]/70 focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/20 transition-[background-color,border-color,box-shadow]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[12.5px] text-[#9A2C2C]">
                    {error}
                  </p>
                )}

                {draftOpened && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="text-[12.5px] text-[#1A3A8F] bg-[#1A3A8F]/[0.06] border border-[#1A3A8F]/20 rounded-xl px-3.5 py-2"
                  >
                    Opening your mail app with this note pre-filled—or click Copy next to Email anytime.
                  </p>
                )}

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#18181B] hover:bg-[#1A3A8F] text-[#FCFBF8] text-[14px] font-medium py-3 px-5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] transition-[background-color,transform] cursor-pointer editorial-shadow"
                >
                  <Send className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span>Send message</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Clean minimalist footer */}
        <footer className="mt-24 sm:mt-28 pt-7 border-t border-[#E2DDD4] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#6B6862]">
          <p className="tabular-nums text-center sm:text-left">
            <span translate="no" className="font-semibold text-[#18181B]">
              {portfolioData.wordmark}
            </span>
            <span className="mx-2 text-[#C8C2B7]" aria-hidden="true">
              ·
            </span>
            © {portfolioData.year} {portfolioData.name}. Hand-drawn in code.
          </p>
          <button
            type="button"
            onClick={onScrollTop}
            className="group inline-flex items-center gap-1.5 min-h-[36px] px-2 hover:text-[#1A3A8F] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 rounded-sm transition-[color,transform] cursor-pointer"
          >
            Back to top
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </footer>
      </div>
    </section>
  );
}
