import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="ProtoMeet home">
      <Image src="/logo.png" alt="" width={28} height={28} className="size-7 transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg]" />
      <span className="text-[15px] font-semibold tracking-tight">ProtoMeet</span>
    </Link>
  );
}
