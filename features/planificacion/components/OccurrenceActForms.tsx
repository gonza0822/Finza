import { confirmOccurrenceAction, omitOccurrenceAction } from "@/lib/actions/recurrence";
import { planificacionContent } from "@/lib/content/planificacion";
import type { PlanningTab } from "@/features/planificacion/planningHref";

interface OccurrenceActFormsProps {
  occurrenceId: string;
  tab: PlanningTab;
  yearMonth: string;
}

/** Confirm / omit for one occurrence; posts tab and month so a failure aviso can return here. */
export function OccurrenceActForms({ occurrenceId, tab, yearMonth }: OccurrenceActFormsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <form action={confirmOccurrenceAction}>
        <input type="hidden" name="id" value={occurrenceId} />
        <input type="hidden" name="tab" value={tab} />
        <input type="hidden" name="mes" value={yearMonth} />
        <button
          type="submit"
          className="cursor-pointer rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {planificacionContent.confirm}
        </button>
      </form>
      <form action={omitOccurrenceAction}>
        <input type="hidden" name="id" value={occurrenceId} />
        <input type="hidden" name="tab" value={tab} />
        <input type="hidden" name="mes" value={yearMonth} />
        <button
          type="submit"
          className="cursor-pointer rounded-2xl border-2 border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-cream focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {planificacionContent.omit}
        </button>
      </form>
    </div>
  );
}
