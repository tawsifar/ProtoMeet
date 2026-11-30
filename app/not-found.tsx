import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70dvh] max-w-6xl content-center px-4 md:px-6">
      <p className="font-mono text-sm text-accent-600">404</p>
      <h1 className="mt-3 max-w-lg text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">
        This stall is not open yet.
      </h1>
      <p className="mt-4 max-w-[52ch] leading-relaxed text-zinc-600">
        The page does not exist, or it is still being built.
      </p>
      <div className="mt-8">
        <Button href="/" variant="secondary" arrow>Back to home</Button>
      </div>
    </section>
  );
}
