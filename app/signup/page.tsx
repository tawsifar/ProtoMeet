import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignupFlow } from "@/components/auth/signup-flow";

export const metadata: Metadata = { title: "Get started" };

export default function SignupPage() {
  return (
    <AuthShell>
      <Suspense>
        <SignupFlow />
      </Suspense>
    </AuthShell>
  );
}
