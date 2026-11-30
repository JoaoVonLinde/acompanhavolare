import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { ContentTransition } from "@/components/animations";
import { adminModules } from "@/components/layout/admin/admin-navigation";
import type { DashboardPeriod } from "@/mocks/dashboard";
import type { PublicationStatus } from "@/types/dashboard";

export function PublicationSummary({
  publication,
  period,
}: {
  publication: PublicationStatus;
  period: DashboardPeriod;
}) {
  const { published, pending, authorizedMedia } = publication;
  const total = published + pending;
  const publishedShare = total ? (published / total) * 100 : 0;

  return (
    <section
      aria-labelledby="publication-title"
      className="flex min-w-0 flex-col rounded-xl border border-border/80 bg-surface px-4 pt-4 pb-3.5 sm:px-5"
    >
      <h2
        id="publication-title"
        className="text-lg leading-snug font-bold tracking-[-0.025em] text-navy"
      >
        Conteúdos recentes
      </h2>
      <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
        Publicação e autorizações no período.
      </p>
      <div aria-live="polite" className="flex flex-1 flex-col justify-center">
        <ContentTransition key={period} className="flex flex-col gap-3.5 py-4">
          <div
            className="h-2 overflow-hidden rounded-full bg-warning-surface"
            aria-hidden
          >
            <div
              className="h-full rounded-full bg-sage"
              style={{ width: `${publishedShare}%` }}
            />
          </div>
          <dl className="grid gap-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full bg-sage"
                />{" "}
                Sessões publicadas
              </dt>
              <dd className="font-bold text-navy tabular-nums">
                {published.toLocaleString("pt-BR")}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full bg-warning/50"
                />{" "}
                Registros não liberados
              </dt>
              <dd className="font-bold text-navy tabular-nums">
                {pending.toLocaleString("pt-BR")}
              </dd>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-offwhite px-2.5 py-2.5">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <ImageIcon
                  aria-hidden
                  className="size-4 shrink-0 text-sage-deep"
                  strokeWidth={1.75}
                />{" "}
                Mídias autorizadas
              </dt>
              <dd className="font-bold text-navy tabular-nums">
                {authorizedMedia.toLocaleString("pt-BR")}
              </dd>
            </div>
          </dl>
        </ContentTransition>
      </div>
      <div className="border-t border-border/55 pt-2.5">
        <Link
          href={adminModules.sessoes.path}
          className="inline-flex items-center gap-1.5 rounded text-sm font-bold text-navy transition-colors duration-(--time-hover) hover:text-sage-deep hover:underline hover:underline-offset-4"
        >
          Consultar registros{" "}
          <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  );
}
