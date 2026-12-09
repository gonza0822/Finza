"use client";

import LoadingSkeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

interface SkeletonProps {
  className?: string;
  containerClassName?: string;
  count?: number;
  height?: string | number;
  width?: string | number;
  borderRadius?: string | number;
}

const SKELETON_BASE = "color-mix(in srgb, var(--primary) 12%, var(--surface))";
const SKELETON_HIGHLIGHT = "color-mix(in srgb, var(--cream) 85%, var(--surface))";

/** Shimmer placeholder via react-loading-skeleton, tinted with Finza tokens. */
export function Skeleton({
  className = "",
  containerClassName,
  count,
  height,
  width,
  borderRadius = "1rem",
}: SkeletonProps) {
  const layoutClass =
    width !== undefined ? "inline-block leading-none" : "block w-full leading-none";

  return (
    <LoadingSkeleton
      baseColor={SKELETON_BASE}
      highlightColor={SKELETON_HIGHLIGHT}
      className={className}
      containerClassName={containerClassName ?? layoutClass}
      count={count}
      height={height}
      width={width}
      borderRadius={borderRadius}
    />
  );
}
