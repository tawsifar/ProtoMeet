import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { HeroArt } from "@/components/landing/hero-art";
import { Reveal } from "@/components/landing/reveal";
import { CountUp } from "@/components/ui/count-up";
import { ConnectDemo } from "@/components/landing/connect-demo";
import { ProblemList } from "@/components/landing/problem-list";
import { RippleText } from "@/components/ui/ripple-text";
import { ConnectionPing, CreditMeter, DeepCheckFocus, GapList, MetricStream } from "@/components/landing/bento";
import { ProjectCard } from "@/components/project/project-card";
import { PROJECTS } from "@/lib/data/mock/projects";
import { SECTORS } from "@/lib/reference/taxonomy";
import { AppIcon } from "@/components/ui/app-icon";

const PROBLEMS = [
  ["After the trophy", "Most hackathon projects stop the week after the event. The code stays on GitHub, the team goes back to class."],
  ["Outside the network", "Teams in Rangpur, Sylhet or Barishal rarely meet the people who fund early products in Dhaka."],
  ["No evidence to read", "Investors scroll pitch decks with claims and no numbers to check. Early projects look the same."],
];

const BENTO = [
  { span: "lg:col-span-5", title: "Readiness Gap", body: "What a builder still lacks, ordered by how many points it adds.", Card: GapList },
  { span: "lg:col-span-4", title: "Deep Check", body: "Our rules flag missing or doubtful claims, with the evidence beside each flag.", Card: DeepCheckFocus },
  { span: "lg:col-span-3", title: "5 free AI checks", body: "Then Premium. Search is never metered.", Card: CreditMeter },
  { span: "lg:col-span-8", title: "Traction you can read", body: "Monthly users, MAU and revenue, marked self-reported or proof attached.", Card: MetricStream },
  { span: "lg:col-span-4", title: "Connect, then talk", body: "Accepted connections unlock email, phone and WhatsApp.", Card: ConnectionPing },
];

export default function Home() {
  const allProjects = PROJECTS;
  const featured = allProjects.filter((p) => p.isLive && p.readiness >= 55).sort((a, b) => b.readiness - a.readiness).slice(0, 6); // two even rows of three
  const strip = allProjects.filter((p) => p.cover && p.outsideDhaka).slice(0, 10);
  const hackathons = [...new Set(allProjects.flatMap((p) => p.hackathons.map((h) => h.eventName)))];
  // Hand-picked so the three hero cards show three different sectors; a hidden project simply drops out.
  const heroCards = ["porashona-pod", "tantshilpo", "karkhanasafe"].flatMap((slug) => allProjects.filter((p) => p.slug === slug && p.cover));

  return (
    <>
      {/* Hero (reference): headline and buttons left; illustration with floating project cards right; inline stats; hackathon row */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-32 right-[-8%] -z-10 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(255_227_198/0.7),transparent_62%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 md:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:pt-14">
          <div className="animate-rise">
            <p className="mb-5 inline-flex items-center rounded-full bg-accent-50 px-3.5 py-1.5 text-sm font-medium text-accent-700 ring-1 ring-accent-100">Where prototypes meet potential backers</p>
            <h1 aria-label="Great ideas deserve the right backing." className="max-w-[13ch] text-[2.6rem] leading-[1.05] font-bold tracking-tighter text-zinc-950 md:text-[3.5rem] lg:text-[3.9rem]">
              <RippleText parts={[{ text: "Great ideas deserve the right " }, { text: "backing.", className: "text-accent-600" }]} />
            </h1>
            <p className="mt-6 max-w-[38ch] text-base leading-relaxed text-zinc-600 md:text-lg">
              Hackathon projects connect builders and investors to create solutions that make a real impact.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/signup?role=builder" size="lg" arrow magnetic className="shadow-[0_18px_32px_-14px_rgba(20,71,50,0.7)]">
                List your project
              </Button>
              <Button href="/browse" size="lg" variant="secondary" className="shadow-[0_16px_30px_-16px_rgba(20,71,50,0.4)]">
                Find projects
              </Button>
            </div>
            <p className="mt-5 text-xs text-zinc-500">Free to join. No investment money ever passes through ProtoMeet.</p>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <HeroArt projects={heroCards} />
          </div>
        </div>

        {/* Stats inline, as in the reference: projects listed, builders, investors, hackathons */}
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 pt-10 md:px-6 lg:grid-cols-4">
          {[
            // Demo-launch figures; real counts take over once they pass these.
            { icon: "idea" as const, value: Math.max(allProjects.length, 234), label: "Projects listed", tint: "bg-accent-50" },
            { icon: "toolbox" as const, value: 252, label: "Builders", tint: "bg-sun-50" },
            { icon: "money-bag" as const, value: 95, label: "Investors", tint: "bg-accent-50" },
            { icon: "trophy" as const, value: Math.max(hackathons.length, 54), label: "Hackathons", tint: "bg-sun-50" },
          ].map(({ icon, value, label, tint }) => (
            <div key={label} className="flex items-center gap-3">
              <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tint}`}><AppIcon name={icon} size={28} /></span>
              <div className="flex flex-col-reverse">
                <dt className="text-sm font-medium text-zinc-500">{label}</dt>
                <dd className="text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl"><CountUp value={value} /></dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Hackathon row (the reference's partner strip, using real hackathons from the listings) */}
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 md:px-6">
          <p className="text-xs text-zinc-500">Projects from hackathons like</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
            {hackathons.filter((h) => h !== "Padma Hack").slice(0, 5).map((h) => (
              <li key={h} className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-zinc-500 transition hover:text-accent-700">
                <AppIcon name="trophy" size={18} className="opacity-50 grayscale" /> {h}
              </li>
            ))}
            <li className="inline-flex items-center rounded-full bg-accent-50 px-3 text-sm whitespace-nowrap font-semibold text-accent-700 ring-1 ring-accent-100">+ others</li>
          </ul>
        </div>
      </section>

      {/* Sector marquee */}
      <div className="overflow-hidden border-y border-zinc-200/80 bg-white py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...SECTORS, ...SECTORS].map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-sm text-zinc-500">
              {s}
              <span className="size-1 rounded-full bg-zinc-300" />
            </span>
          ))}
        </div>
      </div>


      {/* Problem */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:px-6 md:py-32 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="inline-flex items-center rounded-full bg-accent-700 px-4 py-2 text-sm font-semibold tracking-wide text-white uppercase shadow-[0_8px_20px_-10px_rgba(20,71,50,0.6)]">The problem</p>
          <h2 className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tighter md:text-5xl">
            Good projects stall because nobody who could fund them sees them.
          </h2>
        </Reveal>
        <ProblemList items={PROBLEMS} />
      </section>

      {/* Photo band: where the projects come from */}
      <section className="relative isolate overflow-hidden bg-accent-700 py-24 text-zinc-50 md:py-32">
        <Image src="/images/band-bangladesh.webp" alt="" fill sizes="100vw" className="-z-10 scale-105 object-cover opacity-40 blur-[3px]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-950/70 via-zinc-950/30 to-zinc-950" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Reveal>
            <p className="font-mono text-xs text-accent-100">Across Bangladesh</p>
            <h2 className="mt-4 max-w-lg text-3xl leading-tight font-semibold tracking-tighter md:text-5xl">From Rangpur to Rangamati, not only Dhaka.</h2>
          </Reveal>
        </div>
        <div className="mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
            {[...strip, ...strip].map((p, i) => (
              <li key={i} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-3xl">
                <Image src={p.cover!} alt={`${p.name}, ${p.district}`} fill sizes="320px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 text-sm">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="text-zinc-300">{p.district}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works: bento */}
      <section id="how" className="scroll-mt-24 bg-white py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <p className="inline-flex items-center rounded-full bg-accent-700 px-4 py-2 text-sm font-semibold tracking-wide text-white uppercase">How it works</p>
              <h2 className="mt-4 max-w-md text-3xl leading-tight font-bold tracking-tighter text-zinc-950 md:text-5xl">
                List once. AI does the heavy lifting.
              </h2>
            </div>
            <p className="max-w-[48ch] leading-relaxed text-zinc-600 md:justify-self-end">
              ProtoMeet&apos;s AI <span className="font-medium text-accent-700">reads every project the way an investor would</span>. It writes the brief, flags what is missing,
              scores readiness and matches builders with the right people, so nobody has to dig through decks. Every
              result traces back to data the team entered.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-5 gap-y-10 lg:grid-cols-12">
            {BENTO.map(({ span, title, body, Card }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.08} className={`${span} flex flex-col`}>
                <div className="flex min-h-[260px] flex-1 flex-col justify-center rounded-[1.75rem] border border-zinc-200/60 bg-zinc-50/70 p-7 shadow-[0_20px_40px_-15px_rgba(24,24,27,0.06)] md:p-8">
                  <Card />
                </div>
                <h3 className="mt-5 px-2 font-semibold tracking-tight">{title}</h3>
                <p className="mt-1 px-2 text-sm leading-relaxed text-zinc-500">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Connect, then talk: the core flow, shown as a live demo */}
      <section className="relative isolate overflow-hidden py-24 md:py-32">
        <div aria-hidden className="absolute top-10 left-[-10%] -z-10 size-[30rem] rounded-full bg-accent-100/60 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:px-6 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="inline-flex items-center rounded-full bg-accent-700 px-4 py-2 text-sm font-semibold tracking-wide text-white uppercase">Connect, then talk</p>
            <h2 className="mt-4 max-w-lg text-3xl leading-tight font-bold tracking-tighter text-zinc-950 md:text-5xl">
              One click to connect. Then talk it through.
            </h2>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-zinc-600">
              Press Connect on any project or investor. Once they accept, chat right here on ProtoMeet: pitch to investors,
              compare notes with other innovators, or find your next teammate.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Talk with investors", "Share traction, answer questions and set up the next meeting."],
                ["Collaborate with innovators", "Swap ideas with teams solving nearby problems across Bangladesh."],
                ["Stay in one place", "Requests, replies and contact details live in your Network and Messages."],
              ].map(([t, d], k) => (
                <Reveal key={t} delay={k * 0.08}>
                  <li className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-700 text-[11px] font-bold text-white">{k + 1}</span>
                    <span><span className="font-semibold text-zinc-950">{t}.</span> <span className="text-zinc-600">{d}</span></span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/browse" arrow magnetic className="shadow-[0_18px_32px_-14px_rgba(20,71,50,0.7)]">Find people to connect with</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ConnectDemo />
          </Reveal>
        </div>
      </section>

      {/* Two sides */}
      <section className="mx-auto max-w-6xl space-y-6 px-4 py-24 md:px-6 md:py-32">
        {[
          {
            icon: "rocket" as const,
            eyebrow: "For builders",
            title: "List once. Get found by people who fund early.",
            points: ["Free Project Brief written from your own data", "See what investors will question before they ask", "Choose who sees revenue and contact details"],
            cta: ["List your project", "/signup?role=builder"],
            dark: true,
          },
          {
            icon: "binoculars" as const,
            eyebrow: "For investors",
            title: "Search the way you think. Read evidence, not adjectives.",
            points: ["Unlimited search, typo-tolerant, Banglish-aware", "Similarity and Compare between any two projects", "Recommended projects matched to your interests"],
            cta: ["Start finding projects", "/signup?role=investor"],
            dark: false,
          },
        ].map(({ icon, eyebrow, title, points, cta, dark }, i) => (
          <Reveal key={eyebrow}>
            <div
              className={`grid gap-10 rounded-[1.75rem] p-8 md:grid-cols-[1.1fr_1fr] md:p-14 ${dark ? "bg-accent-700 text-zinc-50" : "border border-zinc-200/70 bg-white"} ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div>
                <span className={`grid size-14 place-items-center rounded-2xl ${dark ? "bg-white/10" : "bg-accent-50"}`}>
                  <AppIcon name={icon} size={36} />
                </span>
                <p className={`mt-6 font-mono text-xs ${dark ? "text-accent-100" : "text-accent-600"}`}>{eyebrow}</p>
                <h2 className="mt-3 max-w-md text-2xl leading-tight font-semibold tracking-tighter md:text-4xl">{title}</h2>
                <div className="mt-8">
                  <Button href={cta[1]} variant={dark ? "secondary" : "primary"} arrow magnetic>
                    {cta[0]}
                  </Button>
                </div>
              </div>
              <ul className={`self-end divide-y ${dark ? "divide-white/10" : "divide-zinc-100"}`}>
                {points.map((p) => (
                  <li key={p} className={`flex items-start gap-3 py-4 ${dark ? "text-zinc-300" : "text-zinc-600"}`}>
                    <ArrowUpRight size={16} className={`mt-1 shrink-0 ${dark ? "text-sun-500" : "text-accent-600"}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-6 md:pb-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs text-accent-600">Featured</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">This week on ProtoMeet</h2>
          </div>
          <Button href="/browse" variant="secondary" arrow>
            Browse all projects
          </Button>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 font-mono text-xs text-zinc-400">Synthetic demo data</p>
      </section>

      {/* Closing banner: the original tagline as the last call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-6 md:pb-32">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-accent-500 via-accent-700 to-accent-900 px-6 py-16 text-center text-zinc-50 md:px-12 md:py-24">
            <div aria-hidden className="absolute -top-24 -left-20 -z-10 size-80 animate-glow rounded-full bg-accent-400/30 blur-3xl" />
            <div aria-hidden className="absolute -right-16 -bottom-28 -z-10 size-80 animate-glow rounded-full bg-accent-900/60 blur-3xl [animation-delay:-2.5s]" />
            <h2 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tighter text-balance md:text-6xl">
              Hackathon projects deserve <span className="text-[#efe4c8]">a second life.</span>
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="/signup?role=builder" size="lg" variant="secondary" arrow magnetic>
                List your project
              </Button>
              <Link href="/browse" className="inline-flex h-12 items-center rounded-full px-6 text-[15px] font-medium text-zinc-50 ring-1 ring-white/30 transition hover:bg-white/10 active:scale-[0.97]">
                Find projects
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
