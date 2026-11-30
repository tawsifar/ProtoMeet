import Image from "next/image";
import clsx from "clsx";

// Photo cover when the project has one (stored locally, works offline); otherwise a generated pattern.
const TONES = [
  ["#d5eadf", "#2f8a64"],
  ["#e4e4e7", "#52525b"],
  ["#eef6f2", "#1b5a3f"],
  ["#f4f4f5", "#23724f"],
];

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

type Props = { seed: string; name: string; image?: string; className?: string; priority?: boolean; sizes?: string; flush?: boolean /* edge-to-edge inside a card: no own corners */ };

export function ProjectCover({ seed, name, image, className, priority, flush, sizes = "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" }: Props) {
  const h = hash(seed);
  const [bg, ink] = TONES[h % TONES.length];

  if (image) {
    return (
      <div aria-hidden className={clsx("overflow-hidden bg-zinc-200", !flush && "rounded-2xl", className ?? "relative")}>
        <Image
          src={image}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.04]"
        />
        {/* Tinted fade keeps photos from different sources looking like one set. */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/55 via-zinc-950/5 to-transparent" />
        <div className="absolute inset-0 mix-blend-multiply" style={{ backgroundColor: `${ink}1f` }} />
        <span className="absolute bottom-3 left-4 text-sm font-semibold tracking-tight text-white/95 drop-shadow">{name}</span>
      </div>
    );
  }

  const x = 20 + (h % 60);
  const y = 15 + ((h >> 4) % 60);
  return (
    <div
      aria-hidden
      className={clsx("overflow-hidden", !flush && "rounded-2xl", className ?? "relative")}
      style={{
        backgroundColor: bg,
        backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${ink}33, transparent 55%), linear-gradient(${h % 360}deg, transparent 40%, ${ink}14)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(${ink}22 1px, transparent 1px), linear-gradient(90deg, ${ink}22 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <span
        className="absolute bottom-3 left-4 text-5xl font-semibold tracking-tighter transition-transform duration-700 ease-out-expo group-hover:-translate-y-1"
        style={{ color: `${ink}cc` }}
      >
        {name.slice(0, 2)}
      </span>
    </div>
  );
}
