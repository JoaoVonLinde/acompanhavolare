import type { LucideIcon } from "lucide-react";
import { ContentTransition } from "@/components/animations";
import type { DashboardPeriod } from "@/mocks/dashboard";

export function MetricCard({
  title,
  value,
  description,
  Icon,
  period,
}: {
  title: string;
  value: number;
  description: string;
  Icon: LucideIcon;
  period?: DashboardPeriod;
}) {
  const formattedValue = value.toLocaleString("pt-BR");
  const valueClass =
    "mt-1.5 text-[1.875rem] leading-none font-semibold tracking-[-0.055em] text-navy tabular-nums sm:text-[2rem]";

  return (
    <article className="grid h-full grid-cols-[1fr_auto] content-start items-center gap-x-2 rounded-xl border border-border/80 bg-surface p-3 sm:grid-cols-[auto_1fr] sm:p-4 xl:px-4.5">
      <span className="col-start-2 row-start-2 grid size-7 place-items-center rounded-md bg-sage-soft text-sage-deep sm:col-start-1 sm:row-start-1 sm:size-8">
        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
      </span>
      <h2 className="col-span-2 col-start-1 row-start-1 text-xs leading-snug font-semibold text-navy sm:col-span-1 sm:col-start-2 sm:text-[0.8125rem]">
        {title}
      </h2>
      {period ? (
        <div
          aria-live="polite"
          className="col-start-1 row-start-2 sm:col-span-2"
        >
          <ContentTransition key={period} className={valueClass}>
            {formattedValue}
          </ContentTransition>
        </div>
      ) : (
        <p className={`col-start-1 row-start-2 sm:col-span-2 ${valueClass}`}>
          {formattedValue}
        </p>
      )}
      <p className="col-span-2 col-start-1 row-start-3 mt-1.5 self-start text-xs leading-snug text-muted-foreground">
        {description}
      </p>
    </article>
  );
}
