import { auth } from "@/auth";

/** Name shown in the sidebar footer; streams in after the chrome. */
export async function SidebarUserLabel() {
  const session = await auth();
  const name = session?.user?.name?.trim();
  if (name) {
    return name;
  }
  return session?.user?.email?.trim() || "";
}
