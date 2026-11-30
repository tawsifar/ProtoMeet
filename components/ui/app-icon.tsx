import Image from "next/image";

// Flat colour icons from Icons8 "Fluency" (https://icons8.com, free licence with attribution in the footer).
// Files live in public/icons/fluency at 96 px; decorative, so screen readers skip them.
export type AppIconName =
  | "binoculars" | "bookmark" | "businessman" | "combo-chart" | "conference-call" | "crown" | "handshake" | "hourglass"
  | "idea" | "megaphone" | "money-bag" | "rocket" | "search" | "star" | "toolbox" | "trophy" | "visible";

export function AppIcon({ name, size = 32, className }: { name: AppIconName; size?: number; className?: string }) {
  return <Image src={`/icons/fluency/${name}.png`} alt="" aria-hidden width={size} height={size} className={className} />;
}
