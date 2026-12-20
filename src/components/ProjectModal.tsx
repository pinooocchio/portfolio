"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import ProjectMockup from "./ProjectMockup";

function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      openerRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#18181B]/40 backdrop-blur-[3px] animate-modal-bg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl bg-[#FCFBF8] border border-[#E2DDD4] shadow-2xl animate-modal-card"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button with subtle rotate-on-hover (Animate UI icon feel) */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="group absolute right-4 top-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-[#E2DDD4] text-[#18181B] hover:border-[#1A3A8F]/45 hover:text-[#1A3A8F] active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 transition-[color,border-color,background-color,transform] cursor-pointer"
        >
          <X className="w-4 h-4 transition-transform duration-200 group-hover:rotate-90" />
        </button>

        {/* Preview banner */}
        <div className="aspect-[16/9] w-full border-b border-[#E5E0D6] overflow-hidden rounded-t-2xl">
          <ProjectMockup variant={project.mockup} inModal />
        </div>

        {/* Details body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-[#6B6862] mb-2">
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h3
            id="project-modal-title"
            className="font-hand text-[44px] leading-[1.0] text-[#1A3A8F] mb-3"
          >
            {project.title}
          </h3>

          <p className="text-[15px] leading-relaxed text-[#3F3E3B] mb-5">
            {project.summary}
          </p>

          <div className="mb-6">
            <h4 className="text-[11px] uppercase tracking-[0.14em] text-[#6B6862] font-medium mb-2.5">
              Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#3F3E3B] leading-snug">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1A3A8F] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] px-3 py-1 rounded-full bg-white border border-[#E2DDD4] text-[#5A5854]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E8E3DA]">
            {project.liveUrl !== project.githubUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#18181B] text-white text-[13.5px] font-medium hover:bg-[#1A3A8F] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 transition-[background-color,transform] cursor-pointer"
              >
                {project.liveUrl.includes("/releases") ? "Download / Releases" : "Visit live site"}
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13.5px] font-medium active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3A8F]/60 focus-visible:ring-offset-2 transition-[color,background-color,border-color,transform] ${
                project.liveUrl === project.githubUrl
                  ? "bg-[#18181B] text-white hover:bg-[#1A3A8F]"
                  : "bg-white border border-[#E2DDD4] text-[#18181B] hover:border-[#1A3A8F]/40 hover:text-[#1A3A8F]"
              }`}
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              Source code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
