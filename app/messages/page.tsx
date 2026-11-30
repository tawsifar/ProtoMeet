import { ChatsCircle } from "@phosphor-icons/react/dist/ssr";

// Desktop placeholder beside the inbox; on mobile the inbox fills the screen instead.
export default function MessagesPage() {
  return (
    <div className="hidden h-[70dvh] place-items-center rounded-[1.25rem] border border-dashed border-zinc-300 text-center md:grid">
      <div>
        <ChatsCircle size={32} className="mx-auto text-zinc-400" />
        <p className="mt-3 font-medium">Pick a conversation</p>
        <p className="mt-1 max-w-xs text-sm text-zinc-500">Start one from a project or investor page with the Message button.</p>
      </div>
    </div>
  );
}
