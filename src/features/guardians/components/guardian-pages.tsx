"use client";

import { ClipboardList, FileText, Stethoscope, UserRound } from "lucide-react";
import { VolareBrand } from "@/components/shared/volare-brand";
import { professionals } from "@/mocks/professionals";
import { useGuardian } from "../hooks/use-guardian";
import { guardianPath, longDate } from "../lib/guardian-content";
import {
  ActionLink,
  EmptyNotice,
  PageHeading,
  SectionHeading,
} from "./guardian-ui";
import { PatientSelector } from "./patient-selector";
import { PatientSummary } from "./patient-summary";
import { ReportList } from "./recent-reports";

const sessionsPath = `${guardianPath}/sessoes`;
const reportsPath = `${guardianPath}/relatorios`;
const sheetClass =
  "max-w-3xl rounded-[1.4rem] border border-sand bg-surface p-5 sm:p-9";

function MissingRecord({
  title,
  back,
  icon,
}: {
  title: string;
  back: { href: string; label: string };
  icon: typeof ClipboardList;
}) {
  return (
    <>
      <PageHeading title={title} back={back} />
      <EmptyNotice
        icon={icon}
        title="Este registro está indisponível."
        description="Confira os registros compartilhados para o paciente selecionado."
      />
    </>
  );
}

export function GuardianReports() {
  const { patient, content } = useGuardian();
  return (
    <>
      <PageHeading
        title="Relatórios terapêuticos"
        description={
          patient
            ? `Registros compartilhados sobre o acompanhamento de ${patient.fullName}.`
            : "Registros compartilhados pela equipe."
        }
      />
      <div className="mb-5">
        <PatientSelector />
      </div>
      <ReportList reports={content.reports} />
    </>
  );
}

export function GuardianReportDetail({ id }: { id: string }) {
  const { patient, content } = useGuardian();
  const report = content.reports.find((record) => record.id === id);
  const back = { href: reportsPath, label: "Voltar aos relatórios" };
  if (!report)
    return (
      <MissingRecord
        title="Relatório terapêutico"
        back={back}
        icon={FileText}
      />
    );
  const sections = [
    ["Objetivo das atividades", report.objective],
    ["Descrição do atendimento", report.activities],
    ["Observações profissionais", report.observations],
    ["Evolução observada", report.evolution],
    ["Orientações registradas", report.guidance],
  ];
  return (
    <>
      <PageHeading
        title={report.title}
        description={report.summary}
        back={back}
      />
      <article className={sheetClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <VolareBrand className="text-navy" />
          <p className="rounded-full bg-sage-soft px-3 py-1.5 text-xs font-bold text-sage-deep">
            Relatório fictício
          </p>
        </div>
        <dl className="grid gap-3 border-b py-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Paciente</dt>
            <dd className="mt-1 font-bold text-navy">{patient?.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Fisioterapeuta</dt>
            <dd className="mt-1 font-bold text-navy">
              {professionals[report.professionalId]?.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Data de referência
            </dt>
            <dd className="mt-1 font-bold text-navy">
              <time dateTime={report.createdAt}>
                {longDate(report.createdAt)}
              </time>
            </dd>
          </div>
        </dl>
        <div className="space-y-5 pt-5 sm:space-y-6">
          {sections.map(
            ([title, value]) =>
              value && (
                <section key={title}>
                  <h2 className="font-heading text-xl font-medium text-navy sm:text-2xl">
                    {title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {value}
                  </p>
                </section>
              ),
          )}
        </div>
      </article>
    </>
  );
}

export function GuardianPatientDetail({ id }: { id: string }) {
  const { patient } = useGuardian();
  const back = { href: guardianPath, label: "Voltar ao início" };
  if (!patient || patient.id !== id)
    return (
      <MissingRecord title="Perfil do paciente" back={back} icon={UserRound} />
    );
  return (
    <>
      <PageHeading
        title="Perfil do paciente"
        description={`Código ${patient.code}`}
        back={back}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <PatientSummary patient={patient} link={false} />
        <section
          aria-labelledby="equipe"
          className="rounded-[1.4rem] border border-sand bg-surface px-5 py-4 sm:px-7"
        >
          <SectionHeading id="equipe" title="Equipe de acompanhamento" />
          <ul className="space-y-3">
            {patient.professionalIds.map(
              (id) =>
                professionals[id] && (
                  <li
                    key={id}
                    className="flex items-center gap-3 border-t border-sand pt-3"
                  >
                    <Stethoscope
                      aria-hidden
                      className="size-5 text-sage-deep"
                      strokeWidth={1.65}
                    />
                    <div>
                      <p className="text-sm font-bold text-navy">
                        {professionals[id].name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {id === patient.primaryProfessionalId
                          ? "Fisioterapeuta principal"
                          : "Fisioterapeuta da equipe"}
                      </p>
                    </div>
                  </li>
                ),
            )}
          </ul>
        </section>
      </div>
      <div className="mt-4">
        <ActionLink href={sessionsPath}>Ver histórico de sessões</ActionLink>
      </div>
    </>
  );
}
