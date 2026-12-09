import { OnboardingStepHeader } from "@/features/onboarding/components/OnboardingStepHeader";
import { onboardingContent } from "@/lib/content/onboarding";
import { accountsContent } from "@/lib/content/accounts";
import { cardsContent } from "@/lib/content/cards";
import { planificacionContent } from "@/lib/content/planificacion";
import { DataPending } from "@/features/shell/components/skeletons/DataPending";
import { FieldSkeleton } from "@/features/shell/components/skeletons/shapes";

interface OnboardingPageSkeletonProps {
  path: string;
}

/** Step copy stays; form fields wait if the step still fetches options. */
export function OnboardingPageSkeleton({ path }: OnboardingPageSkeletonProps) {
  const step = path.includes("recurrente") ? 3 : path.includes("tarjeta") ? 2 : 1;
  const title =
    step === 3
      ? onboardingContent.recurrenceTitle
      : step === 2
        ? onboardingContent.cardTitle
        : onboardingContent.accountTitle;
  const body =
    step === 3
      ? onboardingContent.recurrenceBody
      : step === 2
        ? onboardingContent.cardBody
        : onboardingContent.accountBody;
  const labels =
    step === 3
      ? [planificacionContent.nameLabel, planificacionContent.amountLabel, planificacionContent.kindLabel]
      : step === 2
        ? [cardsContent.nameLabel, cardsContent.lastFourLabel, cardsContent.limitLabel]
        : [accountsContent.nameLabel, accountsContent.typeLabel, accountsContent.currencyLabel, accountsContent.balanceLabel];
  const submit =
    step === 3
      ? planificacionContent.submitCreate
      : step === 2
        ? cardsContent.submitCreate
        : accountsContent.submitCreate;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <OnboardingStepHeader step={step} title={title} body={body} />
      <DataPending>
        <div className="flex flex-col gap-4 rounded-3xl border border-primary/10 bg-surface/90 p-6 shadow-md sm:p-8">
          {labels.map((label) => (
            <FieldSkeleton key={label} label={label} />
          ))}
          <span className="mt-2 inline-flex w-fit rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-cream">
            {submit}
          </span>
        </div>
      </DataPending>
    </div>
  );
}
