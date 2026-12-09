import Link from "next/link";

export const pageCtaClass =
  "inline-flex cursor-pointer items-center justify-center rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none";

interface PageHeaderProps {
  title: string;
  actionHref?: string;
  actionLabel?: string;
}

/** List-page h1 plus optional primary action; used by pages and their skeletons. */
export function PageHeader({ title, actionHref, actionLabel }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h1>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className={pageCtaClass}>
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
