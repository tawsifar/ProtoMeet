"use client";

import dynamic from "next/dynamic";

// The charting library is large; load it only when a project page shows traction, after the page is interactive.
const box = (h: number) => function ChartSkeleton() { return <div aria-hidden className="animate-pulse rounded-xl bg-zinc-100" style={{ height: h }} />; };
export const UsersChart = dynamic(() => import("./traction-charts").then((m) => m.UsersChart), { ssr: false, loading: box(220) });
export const RevenueChart = dynamic(() => import("./traction-charts").then((m) => m.RevenueChart), { ssr: false, loading: box(180) });
