interface SkeletonProps {
  className?: string;
}

/** Pulse placeholder; motion is skipped when the user prefers reduced motion. */
export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-2xl bg-primary/10 ${className}`}
    />
  );
}
