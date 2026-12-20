import Image from "next/image";
import type { ProjectMockupKey } from "@/data/portfolio";

const ASSETS: Record<ProjectMockupKey, { src: string; alt: string }> = {
  lifeos: {
    src: "/projects/lifeos-dual.png",
    alt: "LifeOS Android app preview showing Light and OLED Dark modes with anonymized demo data",
  },
  komorebi: {
    src: "/projects/komorebi-prints.png",
    alt: "Komorebi Archive curated wallpapers presented as fanned archival prints",
  },
  wordlex: {
    src: "/projects/wordlex-board.png",
    alt: "WordLex tilted game board preview showing CRANE, POURS, WORKS, and WORDS",
  },
};

/**
 * Displays the three custom 1280x800 (16:10) cream-paper editorial thumbnails
 * matched seamlessly to the "Royal Fountain Pen on Cream Paper" theme.
 */
export default function ProjectMockup({
  variant,
  inModal = false,
}: {
  variant: ProjectMockupKey;
  inModal?: boolean;
}) {
  const { src, alt } = ASSETS[variant];

  return (
    <div className="relative w-full h-full bg-[#F3EFE6] overflow-hidden select-none">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={inModal ? "(max-width: 640px) 100vw, 640px" : "(max-width: 768px) 100vw, 380px"}
        className={`object-cover object-center transition-[filter,transform] duration-500 ease-out ${
          inModal
            ? "sepia-[0.03] contrast-[1.02]"
            : "sepia-[0.06] saturate-[0.92] contrast-[0.98] group-hover:sepia-0 group-hover:saturate-100 group-hover:contrast-100 group-hover:scale-[1.03]"
        }`}
      />
    </div>
  );
}
