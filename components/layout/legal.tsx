// Shared layout for Terms and Privacy: sticky contents on the left, numbered sections on the right.
export type Section = { id: string; title: string; body: React.ReactNode };

export function Legal({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: Section[] }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 md:px-6">
      <p className="font-mono text-xs text-accent-600">Legal · updated {updated}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">{title}</h1>
      <p className="mt-4 max-w-[62ch] leading-relaxed text-zinc-600">{intro}</p>
      <p className="mt-4 max-w-[62ch] rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
        Prototype draft for the Aethermind 2026 competition. It will be reviewed before ProtoMeet handles real users or payments.
      </p>
      <div className="mt-12 grid gap-10 md:grid-cols-[200px_1fr]">
        <nav aria-label="Contents" className="md:sticky md:top-24 md:self-start">
          <ol className="space-y-1 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}><a href={`#${s.id}`} className="block rounded-lg px-2 py-1.5 text-zinc-500 transition-colors hover:bg-accent-50 hover:text-accent-800">{i + 1}. {s.title}</a></li>
            ))}
          </ol>
        </nav>
        <div className="space-y-10 rounded-[1.25rem] border border-zinc-200/70 bg-white p-6 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)] md:p-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">{i + 1}. {s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-zinc-700 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
