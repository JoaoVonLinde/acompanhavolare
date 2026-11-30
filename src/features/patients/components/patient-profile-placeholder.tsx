"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SlideIn } from "@/components/animations";
import { ErrorState, LoadingState } from "@/components/shared/primitives";
import { buttonVariants } from "@/components/ui/button";
import { usePatients } from "../hooks/use-patients";
import { ageLabel, patientsPath } from "../lib/patient-utils";
import { PatientAvatar, PatientStatusBadge } from "./patient-presentation";

export function PatientProfilePlaceholder({
  id,
  history,
}: {
  id: string;
  history: boolean;
}) {
  const { patients, ready } = usePatients();
  const patient = patients.find((record) => record.id === id);
  const back = (
    <Link
      href={patientsPath}
      className={buttonVariants({ variant: "outline", className: "w-fit" })}
    >
      <ArrowLeft aria-hidden /> Voltar para pacientes
    </Link>
  );

  if (!patient) {
    return ready ? (
      <ErrorState
        title="Paciente inexistente"
        description="O cadastro solicitado não está disponível nesta demonstração."
        action={back}
      />
    ) : (
      <LoadingState label="Consultando cadastro demonstrativo" />
    );
  }

  return (
    <SlideIn className="max-w-3xl space-y-4">
      {back}
      <section className="rounded-xl border border-border/80 bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <PatientAvatar patient={patient} className="size-12 sm:size-14" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-sage-deep">
              {history ? "Histórico terapêutico" : "Perfil do paciente"}
            </p>
            <h1 className="font-heading text-2xl wrap-break-word text-navy sm:text-4xl">
              {patient.fullName}
            </h1>
          </div>
          <PatientStatusBadge status={patient.status} />
        </div>
        <p className="mt-4 border-t border-border/80 pt-4 text-sm font-semibold text-navy">
          {patient.code} · {ageLabel(patient.birthDate)}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {history
            ? "O histórico terapêutico estará disponível em uma etapa futura."
            : "O perfil detalhado estará disponível em uma etapa futura."}
        </p>
      </section>
    </SlideIn>
  );
}
