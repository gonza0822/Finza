import { appPages } from "@/lib/content/app";
import { metasContent } from "@/lib/content/metas";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { ProgressRowSkeleton } from "@/features/shell/components/skeletons/shapes";

/** Metas chrome; cards wait on assigned vs target. */
export function MetasPageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <PageHeader
        title={appPages.metas.title}
        actionHref="/metas/nueva"
        actionLabel={metasContent.addGoal}
      />
      <DataPending>
        <ul className="flex flex-col gap-3">
          <li>
            <ProgressRowSkeleton />
          </li>
          <li>
            <ProgressRowSkeleton />
          </li>
        </ul>
      </DataPending>
    </div>
  );
}
