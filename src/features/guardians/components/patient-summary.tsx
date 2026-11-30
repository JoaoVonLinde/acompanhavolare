import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { ageLabel } from "@/features/patients/lib/patient-utils";
import { professionals } from "@/mocks/professionals";
import type { Patient } from "@/types/patient";
import { guardianPath, initials } from "../lib/guardian-content";

export function PatientSummary({
  patient,
  link = true,
  selector,
}: {
  patient: Patient;
  link?: boolean;
  selector?: React.ReactNode;
}) {
  const professional = professionals[patient.primaryProfessionalId];

  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-navy p-5 text-white sm:p-7">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-16 -z-10 size-64 rounded-full border border-sage/25 ring-[22px] ring-sage/5 outline-1 outline-offset-[43px] outline-sage/15"
      />
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          aria-hidden
          className="grid size-12 shrink-0 place-items-center rounded-full bg-sage font-heading text-xl text-navy-deep sm:size-14 sm:text-2xl"
        >
          {initials(patient.fullName)}
        </span>
        <div>
          <p className="font-heading text-[1.65rem] leading-tight font-medium tracking-tight sm:text-[2rem]">
            {patient.fullName}
          </p>
          <p className="mt-1 text-xs leading-relaxed font-medium text-white/85 sm:text-sm">
            {ageLabel(patient.birthDate)} ·{" "}
            {patient.status === "active"
              ? "Em acompanhamento"
              : "Acompanhamento inativo"}
          </p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-white/20 pt-3.5 text-sm leading-relaxed sm:mt-6 sm:pt-4">
        <HeartHandshake
          aria-hidden
          className="size-4 shrink-0 text-sage"
          strokeWidth={1.75}
        />
        <span>
          <span className="text-white/80">Fisioterapeuta principal</span>{" "}
          <span className="font-semibold">
            · {professional?.name ?? "A definir"}
          </span>
        </span>
      </div>
      {(link || selector) && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {link && (
            <Link
              href={`${guardianPath}/paciente/${patient.id}`}
              aria-label="Ver perfil do paciente"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-3.5 text-xs font-bold text-navy transition-colors hover:bg-sage-soft active:translate-y-px sm:text-sm"
            >
              <span>
                Ver perfil<span className="hidden sm:inline"> do paciente</span>
              </span>{" "}
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          )}
          {selector}
        </div>
      )}
    </div>
  );
}
