import type { ReactNode } from "react";
import { appShellContent } from "@/lib/content/app";

interface DataPendingProps {
  children: ReactNode;
}

/** Marks MySQL-shaped placeholders for assistive tech; chrome stays outside. */
export function DataPending({ children }: DataPendingProps) {
  return (
    <div role="status" aria-live="polite" aria-label={appShellContent.loadingAria}>
      <span className="sr-only">{appShellContent.loadingAria}</span>
      {children}
    </div>
  );
}
