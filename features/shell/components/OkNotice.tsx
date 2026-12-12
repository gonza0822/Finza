import { Check } from "lucide-react";

interface OkNoticeProps {
  message: string;
}

/** Short success banner after creating something and landing back on the list. */
export function OkNotice({ message }: OkNoticeProps) {
  return (
    <p
      role="status"
      className="flex items-start gap-2 rounded-2xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-foreground"
    >
      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <span>{message}</span>
    </p>
  );
}
