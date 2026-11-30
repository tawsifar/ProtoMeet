"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { MonthlyMetric } from "@/lib/data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (m: string) => MONTHS[Number(m.slice(5)) - 1];
const fmt = (n: number) => n.toLocaleString("en-US");

const axis = { tick: { fill: "#71717a", fontSize: 11 }, tickLine: false, axisLine: false } as const;
const tip = {
  contentStyle: { borderRadius: 14, border: "1px solid #e4e4e7", fontSize: 12, boxShadow: "0 12px 24px -12px rgba(24,24,27,.25)" },
  cursor: { fill: "#f4f4f5", stroke: "#d4d4d8" },
} as const;

export function UsersChart({ metrics }: { metrics: MonthlyMetric[] }) {
  const data = metrics.map((m) => ({ month: label(m.month), Users: m.totalUsers, MAU: m.mau }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <defs>
          <linearGradient id="users" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2f8a64" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#2f8a64" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#f4f4f5" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={fmt} width={56} />
        <Tooltip {...tip} formatter={(v) => fmt(Number(v))} />
        <Area type="monotone" dataKey="Users" stroke="#23724f" strokeWidth={2} fill="url(#users)" animationDuration={900} />
        <Area type="monotone" dataKey="MAU" stroke="#a1a1aa" strokeWidth={2} strokeDasharray="4 4" fill="transparent" animationDuration={900} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RevenueChart({ metrics }: { metrics: MonthlyMetric[] }) {
  const data = metrics.map((m) => ({ month: label(m.month), Revenue: m.revenueBdt ?? 0 }));
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#f4f4f5" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} width={56} />
        <Tooltip {...tip} formatter={(v) => `BDT ${fmt(Number(v))}`} />
        <Bar dataKey="Revenue" fill="#2f8a64" radius={[8, 8, 0, 0]} maxBarSize={44} animationDuration={900} />
      </BarChart>
    </ResponsiveContainer>
  );
}
