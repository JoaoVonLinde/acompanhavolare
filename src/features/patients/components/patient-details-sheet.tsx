import Link from "next/link";
import { ArrowRight, History, Pencil } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { guardians } from "@/mocks/guardians";
import { professionals } from "@/mocks/professionals";
import type { Patient } from "@/types/patient";
import { ageLabel, patientPath } from "../lib/patient-utils";
import {
  PatientAvatar,
  PatientDate,
  PatientFact,
  PatientStatusBadge,
} from "./patient-presentation";

function PeopleList({
  ids,
  primary,
  people,
}: {
  ids: string[];
  primary: string;
  people: Record<string, { name: string }>;
}) {
  return (
    <ul className="divide-y divide-border/70 rounded-lg border border-border/80">
      {ids.map((id) => (
        <li
          key={id}
          className="flex flex-wrap items-center justify-between gap-1.5 px-3 py-2.5 text-sm font-semibold text-navy"
        >
          {people[id].name}
          {id === primary && (
            <span className="text-xs font-medium text-muted-foreground">
              Principal
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function PatientDetailsSheet({
  patient,
  open,
  onClose,
  onEdit,
  finalFocus,
}: {
  patient?: Patient;
  open: boolean;
  onClose: () => void;
  onEdit: (patient: Patient) => void;
  finalFocus: () => HTMLElement | null;
}) {
  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <SheetContent
        finalFocus={finalFocus}
        className="gap-0 overflow-hidden duration-[250ms] data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        {patient && (
          <>
            <SheetHeader className="shrink-0 gap-1 border-b pr-14 sm:p-6 sm:pr-14">
              <SheetTitle className="text-2xl text-navy">
                Visualização rápida
              </SheetTitle>
              <SheetDescription>
                Resumo do cadastro demonstrativo.
              </SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <PatientAvatar patient={patient} className="size-12" />
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold wrap-break-word text-navy">
                    {patient.fullName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {patient.code}
                  </p>
                </div>
                <PatientStatusBadge status={patient.status} />
              </div>
              <dl className="grid grid-cols-2 gap-4 rounded-lg border border-border/80 bg-offwhite p-3">
                <PatientFact label="Idade">
                  {ageLabel(patient.birthDate)}
                </PatientFact>
                <PatientFact label="Data de nascimento">
                  <PatientDate date={patient.birthDate} />
                </PatientFact>
                <PatientFact label="Última sessão">
                  <PatientDate date={patient.lastSessionDate} />
                </PatientFact>
                <PatientFact label="Data do cadastro">
                  <PatientDate date={patient.createdAt} />
                </PatientFact>
              </dl>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-navy">
                  Pais e responsáveis
                </h3>
                <PeopleList
                  ids={patient.guardianIds}
                  primary={patient.primaryGuardianId}
                  people={guardians}
                />
              </section>
              <section className="space-y-2">
                <h3 className="text-sm font-bold text-navy">Fisioterapeutas</h3>
                <PeopleList
                  ids={patient.professionalIds}
                  primary={patient.primaryProfessionalId}
                  people={professionals}
                />
              </section>
            </div>
            <SheetFooter className="shrink-0 border-t bg-surface sm:px-6">
              <Link
                href={patientPath(patient.id)}
                className={buttonVariants({ className: "justify-between" })}
              >
                Acessar perfil completo <ArrowRight aria-hidden />
              </Link>
              <div className="grid grid-cols-1 gap-2 min-[365px]:grid-cols-2">
                <Button
                  variant="outline"
                  className="px-2 text-xs"
                  onClick={() => onEdit(patient)}
                >
                  <Pencil aria-hidden /> Editar cadastro
                </Button>
                <Link
                  href={patientPath(patient.id, true)}
                  className={buttonVariants({
                    variant: "outline",
                    className: "px-2 text-xs",
                  })}
                >
                  <History aria-hidden /> Consultar histórico
                </Link>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
