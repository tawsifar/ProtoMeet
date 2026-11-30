import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Workspace } from "@/components/layout/workspace";
import Image from "next/image";
import { NetworkView } from "@/components/network/network-view";
import { DemoTag } from "@/components/layout/prototype";

export const metadata: Metadata = { title: "Network" };

export default function NetworkPage() {
  return (
    <Workspace>
      <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-600">Network <DemoTag className="font-sans" /></p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Your connections</h1>
      <p className="mt-3 max-w-[60ch] text-zinc-600">Accepted connections can message each other on ProtoMeet and see each other&apos;s contact details for email, phone or WhatsApp.</p>
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <NetworkView />
        {/* Promote card (reference), pointing at the existing ad builder */}
        <aside className="hidden self-start overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-accent-50 to-white p-5 ring-1 ring-accent-100 lg:mt-10 lg:block">
          <p className="font-semibold tracking-tight text-zinc-950">Promote your project</p>
          <p className="mt-1 text-sm text-zinc-500">Sponsored slot on Browse from BDT 500/week.</p>
          <button type="button" data-demo="The ad builder is not connected yet in this front-end prototype." className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-accent-700 px-4 text-sm font-medium text-white transition hover:bg-accent-800 active:scale-95">Create an ad <ArrowRight size={14} /></button>
          <Image src="/images/image-4.webp" alt="A rising green bar chart with an arrow and taka coins" width={1536} height={1024} sizes="280px" className="mt-5 h-auto w-full" />
        </aside>
      </div>
    </Workspace>
  );
}
