import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { displayDate } from "@/features/patients/lib/patient-utils";
import { professionals } from "@/mocks/professionals";
import type { TherapyReport } from "@/types/guardian";
import { guardianPath } from "../lib/guardian-content";
import { EmptyNotice } from "./guardian-ui";

export function ReportList({ reports }: { reports: TherapyReport[] }) {
  if (!reports.length) {
    return (
      <EmptyNotice
        icon={FileText}
        title="Os relatórios aparecerão aqui."
        description="Você poderá consultar os relatórios terapêuticos quando a equipe compartilhar os registros."
      />
    );
  }

  return (
    <ul className="divide-y divide-sand/80 rounded-[1.4rem] border border-sand bg-surface px-4 sm:px-6">
      {reports.map((report) => (
        <li key={report.id}>
          <Link
            href={`${guardianPath}/relatorios/${report.id}`}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-lg py-4 transition-colors hover:bg-sage-soft/55 sm:gap-4 sm:py-5"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-sage-soft text-sage-deep sm:size-11">
              <FileText aria-hidden className="size-5" strokeWidth={1.65} />
            </span>
            <span>
              <span className="block text-sm leading-snug font-bold text-navy sm:text-base">
                {report.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed font-semibold text-muted-foreground">
                <time dateTime={report.createdAt}>
                  {displayDate(report.createdAt)}
                </time>{" "}
                · {professionals[report.professionalId]?.name}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {report.summary}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="mt-1 size-4 text-sage-deep"
              strokeWidth={1.75}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
