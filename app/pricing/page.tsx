import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { ITEMS, type Item } from "@/lib/reference/plans";
import { AppIcon } from "@/components/ui/app-icon";
import { PixelCanvas } from "@/components/ui/pixel-canvas";

export const metadata: Metadata = { title: "Pricing" };

const FREE: Item = {
  id: "free", kind: "plan", title: "Free", audience: "Everyone", priceBdt: 0, period: "forever",
  includes: ["5 free AI checks", "Unlimited search, instant and smart", "Free Project Brief on every project", "Contact teams directly", "Up to 2 projects (builders)"],
};

const fmt = (n: number) => n.toLocaleString("en-US");

// Module-level so the canvas effect does not rebuild on every render.
const PIXELS = ["#cde7d7", "#9fd1b3", "#6cb68c"];
const PIXELS_FEATURED = ["#b9dfc8", "#5aab80", "#f2c46b"];

// Layered green ridges with a soft sun and clouds, fading into the page colour; replaces the spinning star.
function Mountains() {
  return (
    <svg aria-hidden viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] w-full">
      <defs>
        <radialGradient id="pr-sun"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.45" stopColor="#ffe9a8" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
        <linearGradient id="pr-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#f7f5ef" stopOpacity="0" /><stop offset="1" stopColor="#f7f5ef" /></linearGradient>
      </defs>
      <circle cx="1130" cy="190" r="150" fill="url(#pr-sun)" />
      <circle cx="1130" cy="190" r="44" fill="#ffe08a" opacity="0.7" />
      <g fill="#fff" opacity="0.8" className="animate-float">
        <ellipse cx="250" cy="150" rx="70" ry="16" /><ellipse cx="290" cy="138" rx="40" ry="18" />
        <ellipse cx="1290" cy="110" rx="56" ry="12" /><ellipse cx="1260" cy="100" rx="30" ry="14" />
      </g>
      <path fill="#d6eadc" d="M0 330 L110 280 L210 310 L340 220 L470 300 L600 250 L730 320 L860 215 L990 290 L1120 240 L1250 300 L1360 255 L1440 280 V560 H0Z" />
      <path fill="#b3d8c0" d="M0 400 Q90 340 180 370 T360 340 Q450 300 560 380 T780 350 Q880 300 990 390 T1210 350 Q1330 320 1440 360 V560 H0Z" />
      <path fill="#8cc4a1" opacity="0.85" d="M0 470 C180 420 330 460 500 430 S840 395 1030 445 S1320 425 1440 410 V560 H0Z" />
      <rect width="1440" height="560" fill="url(#pr-fade)" />
    </svg>
  );
}

function PlanCard({ item, featured }: { item: Item; featured?: boolean }) {
  return (
    <div
      className={clsx(
        "relative isolate flex flex-col rounded-[1.25rem] p-7 md:p-8",
        featured ? "border-2 border-accent-600 bg-white shadow-[0_40px_80px_-40px_rgba(20,71,50,0.45)] ring-4 ring-accent-50 lg:-mt-6 lg:pb-14" : "border border-zinc-200/70 bg-white",
      )}
    >
      <PixelCanvas colors={featured ? PIXELS_FEATURED : PIXELS} />
      {featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-700 px-3 py-1 text-[11px] font-semibold text-white shadow">Recommended</span>}
      <p className={clsx("text-sm", featured ? "font-medium text-accent-700" : "text-zinc-500")}>For {item.audience.toLowerCase()}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h2>
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-sm">BDT</span>
        <span className="font-mono text-5xl tracking-tight">{fmt(item.priceBdt)}</span>
        <span className="text-sm text-zinc-500">/ {item.period}</span>
      </p>
      <ul className="mt-8 flex-1 space-y-3">
        {item.includes.map((t) => (
          <li key={t} className="flex gap-3 text-sm text-zinc-600">
            <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-accent-600" /> {t}
          </li>
        ))}
      </ul>
      <div className="mt-8 [&_a]:w-full [&_a]:justify-center [&>div]:block">
        <Button
          href="/signup"
          variant={item.id === "free" ? "ghost" : "primary"}
          className={clsx(item.id === "free" && "ring-1 ring-zinc-200")}
          arrow={item.id !== "free"}
          magnetic={featured}
        >
          {item.id === "free" ? "Start free" : `Get ${item.title}`}
        </Button>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const plans = ITEMS.filter((i) => i.kind === "plan");
  const ads = ITEMS.filter((i) => i.kind === "ad");

  return (
    <div className="relative isolate overflow-hidden">
    <Mountains />
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 md:px-6">
      <header className="relative mx-auto max-w-2xl text-center">
        <div>
          <p className="font-mono text-xs text-accent-600">Pricing</p>
          <h1 className="mx-auto mt-2 max-w-xl text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Search is free. Pay only for deeper AI checks.</h1>
        </div>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-500">
          Plans never change scores, flags or rankings. ProtoMeet never handles investment money.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.1fr_1fr] lg:items-start">
        <PlanCard item={FREE} />
        <PlanCard item={plans[0]} featured />
        <PlanCard item={plans[1]} />
      </div>

      <section className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-accent-600">Advertising</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tighter md:text-4xl">Get seen by the right side of the market</h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">Ads are always labelled Sponsored, never more than 1 in 5 results, and never change organic order or AI output.</p>
        </div>
        <ul className="mt-10 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {ads.map((ad) => (
            <li key={ad.id} className="grid gap-4 py-7 md:grid-cols-[auto_1fr_auto_auto] md:items-center md:gap-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent-50 text-accent-700">
                {ad.id === "promoted-4weeks" ? (
                  // Two rockets for the longer run, so the two promotion rows don't look identical.
                  <span className="relative size-9"><AppIcon name="rocket" size={26} className="absolute top-0 left-0 opacity-70" /><AppIcon name="rocket" size={30} className="absolute right-0 bottom-0" /></span>
                ) : ad.audience === "Builders" ? <AppIcon name="rocket" size={30} /> : <AppIcon name="megaphone" size={30} />}
              </span>
              <div>
                <p className="font-semibold tracking-tight">{ad.title} <span className="font-normal text-zinc-500">· {ad.period}</span></p>
                <p className="mt-1 text-sm text-zinc-500">For {ad.audience.toLowerCase()} · {ad.includes.join(" · ")}</p>
              </div>
              <p className="font-mono text-lg">BDT {fmt(ad.priceBdt)}</p>
              <Button href="/signup" variant="secondary" arrow>Buy</Button>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-xs text-zinc-400">Prices are early assumptions and may change. Checkout is not connected in this prototype and no money is charged.</p>
    </div>
    </div>
  );
}
