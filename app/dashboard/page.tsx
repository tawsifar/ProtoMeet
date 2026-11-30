import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/dashboard";
import { Workspace } from "@/components/layout/workspace";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <Workspace>
      <Dashboard />
    </Workspace>
  );
}
