import Image from "next/image";
import clsx from "clsx";

// Fired after someone changes their photo, so the navbar refreshes without a reload.
export const PROFILE_EVENT = "protomeet:profile-updated";

// Profile photo with an initials fallback. `src` is a site path or a Supabase Storage public URL.
export function Avatar({ name, src, size = 40, className }: { name: string; src?: string | null; size?: number; className?: string }) {
  const initials = name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "?";
  return src ? (
    <Image src={src} alt="" width={size} height={size} sizes={`${size}px`} className={clsx("shrink-0 rounded-full object-cover", className)} style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden className={clsx("grid shrink-0 place-items-center rounded-full bg-accent-700 font-medium text-zinc-50", className)} style={{ width: size, height: size, fontSize: Math.max(10, size * 0.38) }}>
      {initials}
    </span>
  );
}
