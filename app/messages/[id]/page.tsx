import { Suspense } from "react";
import { Thread } from "@/components/messages/thread";
import { ALL_CONVERSATION_IDS } from "@/lib/data/mock/workspace";

// Front-end prototype: one page per sample conversation.
export function generateStaticParams() {
  return ALL_CONVERSATION_IDS.map((id) => ({ id }));
}

export default function ConversationPage({ params }: PageProps<"/messages/[id]">) {
  return (
    <Suspense fallback={<div className="h-[70dvh] animate-pulse rounded-[1.25rem] bg-zinc-200/60" />}>
      <Conversation params={params} />
    </Suspense>
  );
}

async function Conversation({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Thread key={id} id={id} />;
}
