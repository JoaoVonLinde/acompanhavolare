import {
  ClipboardCheck,
  ClipboardList,
  FilePenLine,
  Image,
  UserRoundPlus,
} from "lucide-react";
import { dashboardActivities } from "@/mocks/activities";
import type { DashboardActivity } from "@/types/dashboard";

const activityStyles = {
  session: { Icon: ClipboardList, className: "bg-sage-soft text-sage-deep" },
  media: { Icon: Image, className: "bg-navy-soft text-information" },
  patient: { Icon: UserRoundPlus, className: "bg-sage-soft text-sage-deep" },
  update: { Icon: FilePenLine, className: "bg-sand-soft text-navy" },
  publication: {
    Icon: ClipboardCheck,
    className: "bg-sage-soft text-sage-deep",
  },
} satisfies Record<
  DashboardActivity["kind"],
  { Icon: typeof ClipboardList; className: string }
>;

export function RecentActivities() {
  return (
    <section
      aria-labelledby="activity-title"
      className="min-w-0 rounded-xl border border-border/80 bg-surface px-4 pt-4 pb-1 sm:px-5"
    >
      <h2
        id="activity-title"
        className="text-lg leading-snug font-bold tracking-[-0.025em] text-navy"
      >
        Atividades recentes
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Atividades de demonstração
      </p>
      <ol className="mt-2 divide-y divide-border/60">
        {dashboardActivities.map(
          ({ id, kind, actor, action, subject, dateTime, timeLabel }) => {
            const { Icon, className } = activityStyles[kind];
            return (
              <li key={id} className="flex items-start gap-2.5 py-3">
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-md ${className}`}
                >
                  <Icon aria-hidden className="size-3.5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">
                    <span className="font-bold text-navy">{actor}</span>{" "}
                    {action}
                    {subject && (
                      <>
                        {" "}
                        <span className="font-semibold text-navy">
                          {subject}
                        </span>
                        .
                      </>
                    )}
                  </p>
                  <time
                    dateTime={dateTime}
                    className="mt-0.5 block text-xs text-muted-foreground tabular-nums"
                  >
                    {timeLabel}
                  </time>
                </div>
              </li>
            );
          },
        )}
      </ol>
    </section>
  );
}
