import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/features/shell/components/AppShell";
import { SidebarUserLabel } from "@/features/shell/SidebarUserLabel";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** Shell stays mounted; page skeletons live in template.tsx. */
export default function DashboardGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AppShell
      userLabel={
        <Suspense fallback={null}>
          <SidebarUserLabel />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}
