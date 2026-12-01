import Image from "next/image";
import type { Project } from "@/data/portfolio";

/**
 * Cover art for a project card. Uses the project's screenshot when one is set
 * in data/portfolio.ts; otherwise draws a simple diagram that hints at what
 * the project does.
 */
export default function ProjectCover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-wash">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="aspect-[16/10] overflow-hidden rounded-xl bg-accent-wash"
    >
      <svg viewBox="0 0 320 200" className="h-full w-full" fill="none">
        {motifs[project.slug] ?? motifs.default}
      </svg>
    </div>
  );
}

const ink = "#1f3fd9";
const soft = "#b9c4f4";

const motifs: Record<string, React.ReactNode> = {
  /* Rising signal lines over a baseline grid */
  "global-macro-radar": (
    <>
      {[50, 90, 130, 170].map((y) => (
        <line key={y} x1="32" x2="288" y1={y} y2={y} stroke={soft} strokeWidth="1" />
      ))}
      <polyline
        points="32,150 72,138 112,146 152,108 192,118 232,72 288,52"
        stroke={ink}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="32,166 72,160 112,128 152,140 192,98 232,112 288,96"
        stroke={soft}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="232" cy="72" r="7" fill="#ffffff" stroke={ink} strokeWidth="3" />
    </>
  ),
  /* Price bars for the same item across stores, cheapest highlighted */
  "smart-grocery-ai": (
    <>
      {[
        { x: 56, h: 96 },
        { x: 112, h: 72 },
        { x: 168, h: 118 },
        { x: 224, h: 84 },
      ].map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={160 - bar.h}
          width="40"
          height={bar.h}
          rx="6"
          fill={bar.h === 72 ? ink : soft}
        />
      ))}
      <line x1="40" x2="280" y1="160" y2="160" stroke={ink} strokeWidth="2" />
    </>
  ),
  /* A grid of tokens with one selected */
  "nft-marketplace": (
    <>
      {[0, 1, 2, 3].map((col) =>
        [0, 1].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={44 + col * 60}
            y={40 + row * 64}
            width="48"
            height="48"
            rx="10"
            fill={col === 2 && row === 0 ? ink : "#ffffff"}
            stroke={col === 2 && row === 0 ? ink : soft}
            strokeWidth="2"
          />
        )),
      )}
    </>
  ),
  default: (
    <>
      <rect x="60" y="48" width="200" height="104" rx="12" fill="#ffffff" stroke={soft} strokeWidth="2" />
      <line x1="84" x2="196" y1="84" y2="84" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <line x1="84" x2="236" y1="108" y2="108" stroke={soft} strokeWidth="4" strokeLinecap="round" />
      <line x1="84" x2="164" y1="128" y2="128" stroke={soft} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
};
