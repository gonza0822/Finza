import { accountsContent } from "@/lib/content/accounts";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { ListRowSkeleton } from "@/features/shell/components/skeletons/shapes";

/** Cuentas chrome with peso/dólar headings; rows wait on balances. */
export function CuentasPageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <PageHeader
        title={accountsContent.listTitle}
        actionHref="/cuentas/nueva"
        actionLabel={accountsContent.addAccount}
      />
      <DataPending>
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
              {accountsContent.groupArs}
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <ListRowSkeleton />
              </li>
              <li>
                <ListRowSkeleton />
              </li>
              <li>
                <ListRowSkeleton />
              </li>
            </ul>
          </section>
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
              {accountsContent.groupUsd}
            </h2>
            <ul className="flex flex-col gap-3">
              <li>
                <ListRowSkeleton />
              </li>
            </ul>
          </section>
        </div>
      </DataPending>
    </div>
  );
}
