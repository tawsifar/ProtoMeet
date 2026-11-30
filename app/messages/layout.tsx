import type { Metadata } from "next";
import { Inbox, MessagesGate } from "@/components/messages/inbox";

export const metadata: Metadata = { title: "Messages" };

// Front-end prototype: sample conversations for the previewed side; nothing is sent or stored.
export default function MessagesLayout({ children }: LayoutProps<"/messages">) {
  return (
    <MessagesGate>
      <div className="mx-auto grid max-w-[1180px] gap-5 px-4 pt-8 pb-16 md:grid-cols-[340px_1fr] md:px-6">
        <Inbox />
        {children}
      </div>
    </MessagesGate>
  );
}
