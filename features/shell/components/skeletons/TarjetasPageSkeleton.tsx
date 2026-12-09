import { cardsContent } from "@/lib/content/cards";
import { PageHeader } from "@/features/shell/components/PageHeader";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { ListRowSkeleton } from "@/features/shell/components/skeletons/shapes";

/** Tarjetas chrome with peso/dólar headings; rows wait on debt and due dates. */
export function TarjetasPageSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <PageHeader
        title={cardsContent.listTitle}
        actionHref="/tarjetas/nueva"
        actionLabel={cardsContent.addCard}
      />
      <DataPending>
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">
              {cardsContent.groupArs}
            </h2>
            <ul className="flex flex-col gap-3">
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
              {cardsContent.groupUsd}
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
