import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { categoriesContent } from "@/lib/content/categories";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { Skeleton } from "@/components/ui/Skeleton";

const groups = [
  categoriesContent.groupGasto,
  categoriesContent.groupIngreso,
  categoriesContent.groupAjuste,
] as const;

/** Category catalog chrome; names wait on the seed table. */
export function CategoriasPageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Link
          href="/mas"
          className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {categoriesContent.backToMas}
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {categoriesContent.title}
        </h1>
        <p className="text-base leading-7 text-muted">{categoriesContent.lead}</p>
        <p className="text-sm text-muted">{categoriesContent.pinLegend}</p>
      </header>
      <DataPending>
        <div className="flex flex-col gap-8">
          {groups.map((group) => (
            <section key={group} className="flex flex-col gap-3">
              <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">{group}</h2>
              <ul className="flex flex-col gap-2">
                {Array.from({ length: 4 }, (_, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-surface/90 px-4 py-3"
                  >
                    <span className="size-2.5 shrink-0 rounded-full bg-primary/20" aria-hidden />
                    <Skeleton height="1.25rem" width="1.25rem" borderRadius="0.375rem" />
                    <Skeleton height="1rem" width="8rem" borderRadius="0.5rem" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </DataPending>
    </div>
  );
}
