import Image from "next/image";
import Link from "next/link";
import { Gauge, PaperPlaneTilt, Sparkle } from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";
import type { Project } from "@/lib/data";

// Sector tints for the floating cards (reference: green Climate Tech, orange EdTech, green AgriTech).
const TINT = ["text-accent-600", "text-sun-600", "text-accent-600"];
// Card positions over the illustration, matching the reference layout; the third card is tilted.
const SPOT = [
  "top-[2%] right-[6%] w-56 [animation-delay:0s]",
  "top-[24%] left-[2%] w-52 [animation-delay:-2s]",
  "top-[34%] right-[-2%] w-52 rotate-[7deg] [animation-delay:-4s]",
];
const SPARKLES = ["top-[14%] left-[30%] size-4", "top-[1%] right-[40%] size-3", "top-[31%] right-[45%] size-4", "top-[17%] right-[0%] size-5", "bottom-[34%] left-[1%] size-3"];

// Right half of the hero: illustration (Image 1) with live project cards, a dashed paper-plane path and sparkles on top.
export function HeroArt({ projects }: { projects: Project[] }) {
  return (
    <div className="relative mx-auto aspect-[1.06] w-full max-w-[620px]">
      {/* Still, yellow glowing sun behind the top cards (reference: soft sun disc, top right) */}
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -top-[10%] right-[2%] -z-10 w-[52%] overflow-visible">
        <defs>
          <radialGradient id="sun-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff6c4" />
            <stop offset="55%" stopColor="#ffe066" />
            <stop offset="100%" stopColor="#ffd23f" />
          </radialGradient>
          <radialGradient id="sun-halo" cx="50%" cy="50%" r="50%">
            <stop offset="35%" stopColor="#ffe58a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffe58a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#sun-halo)" />
        <g stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="100" y1="22" x2="100" y2="34" transform={`rotate(${i * 30} 100 100)`} />
          ))}
        </g>
        <circle cx="100" cy="100" r="52" fill="url(#sun-core)" />
      </svg>
      <div aria-hidden className="absolute inset-x-[6%] bottom-[4%] -z-10 h-1/2 rounded-full bg-accent-100/60 blur-3xl" />

      {/* Illustration area: people, wind turbine, solar panel and buildings (see IMAGE-PROMPTS.md) */}
      {/* Image 1: transparent PNG/WebP, scene in its lower two thirds so the cards float over the empty top */}
      <Image
        src="/images/image-1.webp"
        alt="Three young builders working on laptops and a tablet beside a wind turbine, small city buildings and a solar panel"
        width={1536}
        height={1024}
        priority
        sizes="(min-width: 1024px) 620px, 100vw"
        className="absolute inset-x-0 bottom-0 h-auto w-full select-none"
      />

      {/* Arrow 1: dashed flight path ending in a paper plane, in open space left of the top card */}
      <svg aria-hidden viewBox="0 0 200 150" className="absolute top-[4%] left-[8%] w-[34%] text-accent-300">
        <path d="M6 142 C 24 70, 96 118, 120 62 S 168 22, 186 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeDasharray="6 7" strokeLinecap="round" className="animate-dash" />
      </svg>
      <PaperPlaneTilt aria-hidden weight="duotone" className="absolute top-[0%] left-[40%] size-9 animate-float text-accent-700" />

      {/* Arrow 2: curly arrow above the tilted card (reference, right side) */}
      <svg aria-hidden viewBox="0 0 80 60" className="absolute top-[21%] right-[3%] w-[12%] text-accent-400">
        <path d="M6 48 C 18 20, 40 52, 46 30 C 50 14, 34 12, 36 26 C 38 40, 62 34, 72 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M63 12 L72 11 L71 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {SPARKLES.map((c, i) => (
        <Sparkle key={c} aria-hidden weight="fill" style={{ animationDelay: `${-i * 0.7}s` }} className={clsx("absolute animate-twinkle text-sun-500", c)} />
      ))}

      {/* Floating project cards: real listings, not mock-ups */}
      {projects.slice(0, 3).map((p, i) => (
        <Link
          key={p.id}
          href={`/projects/${p.slug}`}
          className={clsx(
            "group absolute hidden animate-float items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-2.5 pr-4 shadow-[0_24px_44px_-20px_rgba(20,71,50,0.45)] backdrop-blur transition-shadow hover:shadow-[0_28px_50px_-18px_rgba(20,71,50,0.6)] sm:flex",
            SPOT[i],
          )}
        >
          <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-accent-50">
            {p.cover && <Image src={p.cover} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 group-hover:scale-110" />}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-zinc-950">{p.name}</span>
            <span className={clsx("block truncate text-xs font-semibold", TINT[i])}>{p.sectors[0]}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-zinc-600">
              <Gauge size={13} weight="fill" className="text-sun-500" /> {p.readiness} readiness
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
