import type { Metadata } from "next";
import { appPageMetadata } from "@/features/shell/pageMetadata";
import { MasScreen } from "@/features/mas/components/MasScreen";

export const metadata: Metadata = appPageMetadata("mas");

/** Settings hub: profile, categories, and logout. */
export default function MasPage() {
  return <MasScreen />;
}
