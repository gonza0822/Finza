import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { auth } from "@/auth";
import { SETUP_COOKIE } from "@/lib/onboarding/setupCookie";
import { listActiveMoneyAccounts } from "@/lib/services/moneyAccountService";
import { LoadedRoute } from "@/features/shell/LoadedRoute";

interface DashboardGuardProps {
  children: ReactNode;
}

/** Session and onboarding checks; kept out of the layout so the shell can paint first. */
export async function DashboardGuard({ children }: DashboardGuardProps) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const path = (await headers()).get("x-finza-path") ?? "";
  const setup = (await cookies()).get(SETUP_COOKIE)?.value === "1";
  const accounts = await listActiveMoneyAccounts(session.user.id);
  const onSetup = path.startsWith("/onboarding");

  if (accounts.length === 0 && !onSetup) {
    redirect("/onboarding");
  }
  if (onSetup && accounts.length === 0 && path !== "/onboarding") {
    redirect("/onboarding");
  }
  if (onSetup && accounts.length > 0 && !setup) {
    redirect("/inicio");
  }

  return <LoadedRoute>{children}</LoadedRoute>;
}
