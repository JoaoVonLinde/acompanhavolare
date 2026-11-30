import Link from "next/link";
import {
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowUp,
  Ellipsis,
  Eye,
  History,
  Pencil,
  UserRoundCheck,
  UserRoundMinus,
} from "lucide-react";
import { useRef, type ReactNode } from "react";
import { StatusBadge } from "@/components/shared/primitives";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { guardians } from "@/mocks/guardians";
import { professionals } from "@/mocks/professionals";
import type { Patient, PatientStatus } from "@/types/patient";
import {
  patientSortColumns,
  type PatientSort,
  type SortColumn,
} from "../lib/patient-filters";
import { ageLabel, displayDate, patientPath } from "../lib/patient-utils";

const avatarTones = [
  "bg-sage-soft text-sage-deep",
  "bg-navy-soft text-information",
  "bg-error-surface text-error",
  "bg-warning-surface text-warning",
  "bg-sand-soft text-navy",
];

export function PatientAvatar({
  patient,
  className,
}: {
  patient: Patient;
  className?: string;
}) {
  const words = patient.fullName.trim().split(/\s+/);
  const initials =
    `${words[0][0]}${words.length > 1 ? words.at(-1)?.[0] : ""}`.toLocaleUpperCase(
      "pt-BR",
    );
  const tone = (Number(patient.code.slice(4)) - 1) % avatarTones.length;
  return (
    <Avatar aria-hidden className={cn("size-9 shrink-0", className)}>
      <AvatarFallback className={cn("text-xs font-bold", avatarTones[tone])}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}

export function PatientStatusBadge({ status }: { status: PatientStatus }) {
  return (
    <StatusBadge tone={status === "active" ? "success" : "neutral"}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {status === "active" ? "Ativo" : "Inativo"}
    </StatusBadge>
  );
}

export function PatientDate({ date }: { date?: string }) {
  return date ? (
    <time dateTime={date} className="tabular-nums">
      {displayDate(date)}
    </time>
  ) : (
    <span>Sem sessão</span>
  );
}

export type PatientAction = "details" | "edit" | "status";
export type OpenPatient = (
  action: PatientAction,
  patient: Patient,
  origin: HTMLElement | null,
) => void;

function PatientActions({
  patient,
  onOpen,
}: {
  patient: Patient;
  onOpen: OpenPatient;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const active = patient.status === "active";
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  ref={trigger}
                  variant="ghost"
                  size="icon-sm"
                  className="size-9 text-muted-foreground"
                  aria-label={`Ações para ${patient.fullName}`}
                />
              }
            />
          }
        >
          <Ellipsis aria-hidden className="size-4" />
        </TooltipTrigger>
        <TooltipContent>Ações do paciente</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" className="min-w-48 duration-[180ms]">
        <DropdownMenuItem
          onClick={() => onOpen("details", patient, trigger.current)}
        >
          <Eye aria-hidden /> Visualização rápida
        </DropdownMenuItem>
        <DropdownMenuItem
          nativeButton={false}
          render={<Link href={patientPath(patient.id)} />}
        >
          <ArrowRight aria-hidden /> Acessar perfil
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onOpen("edit", patient, trigger.current)}
        >
          <Pencil aria-hidden /> Editar cadastro
        </DropdownMenuItem>
        <DropdownMenuItem
          nativeButton={false}
          render={<Link href={patientPath(patient.id, true)} />}
        >
          <History aria-hidden /> Consultar histórico
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onOpen("status", patient, trigger.current)}
          variant={active ? "destructive" : "default"}
        >
          {active ? (
            <UserRoundMinus aria-hidden />
          ) : (
            <UserRoundCheck aria-hidden />
          )}
          {active ? "Desativar paciente" : "Ativar paciente"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SortHeader({
  column,
  sort,
  onSort,
}: {
  column: SortColumn;
  sort: PatientSort;
  onSort: (column: SortColumn) => void;
}) {
  const current = sort.column === column;
  const Icon = !current
    ? ArrowDownUp
    : sort.direction === "ascending"
      ? ArrowUp
      : ArrowDown;
  return (
    <TableHead scope="col" aria-sort={current ? sort.direction : undefined}>
      <button
        type="button"
        className="inline-flex min-h-8 items-center gap-1 rounded text-xs font-bold hover:text-sage-deep"
        onClick={() => onSort(column)}
      >
        {patientSortColumns[column]}{" "}
        <Icon aria-hidden className="size-3.5 text-muted-foreground" />
      </button>
    </TableHead>
  );
}

export function PatientsTable({
  patients,
  sort,
  onSort,
  onOpen,
}: {
  patients: Patient[];
  sort: PatientSort;
  onSort: (column: SortColumn) => void;
  onOpen: OpenPatient;
}) {
  return (
    <Table
      scrollLabel="Tabela de pacientes com rolagem horizontal"
      className="min-w-[38rem] text-xs @min-[54rem]:text-sm [&_td]:px-2 [&_td]:py-2 [&_th]:h-9 [&_th]:px-2 [&_tr>*:first-child]:pl-3 [&_tr>*:last-child]:pr-3 sm:[&_tr>*:first-child]:pl-5 sm:[&_tr>*:last-child]:pr-5"
    >
      <caption className="sr-only">Pacientes cadastrados</caption>
      <TableHeader className="bg-offwhite">
        <TableRow className="hover:bg-transparent">
          <SortHeader column="name" sort={sort} onSort={onSort} />
          <SortHeader column="age" sort={sort} onSort={onSort} />
          <TableHead
            scope="col"
            className="hidden text-xs @min-[43rem]:table-cell"
          >
            Responsável principal
          </TableHead>
          <TableHead scope="col" className="text-xs">
            Fisioterapeuta
          </TableHead>
          <SortHeader column="session" sort={sort} onSort={onSort} />
          <SortHeader column="status" sort={sort} onSort={onSort} />
          <TableHead scope="col" className="text-right text-xs">
            Ações
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {patients.map((patient) => (
          <TableRow
            key={patient.id}
            className="border-border/70 text-muted-foreground duration-(--time-hover) hover:bg-offwhite/75"
          >
            <TableCell>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) =>
                  onOpen("details", patient, event.currentTarget)
                }
                className="flex items-center gap-2 rounded text-left"
              >
                <PatientAvatar patient={patient} />
                <span className="min-w-0">
                  <span
                    className="block max-w-[32ch] truncate font-bold text-navy hover:underline hover:underline-offset-3"
                    title={patient.fullName}
                  >
                    {patient.fullName}
                  </span>
                  <span className="block text-[0.6875rem] font-medium tabular-nums">
                    {patient.code}
                  </span>
                </span>
              </button>
            </TableCell>
            <TableCell>{ageLabel(patient.birthDate)}</TableCell>
            <TableCell className="hidden @min-[43rem]:table-cell">
              {guardians[patient.primaryGuardianId].name}
            </TableCell>
            <TableCell>
              {professionals[patient.primaryProfessionalId].name}
            </TableCell>
            <TableCell>
              <PatientDate date={patient.lastSessionDate} />
            </TableCell>
            <TableCell>
              <PatientStatusBadge status={patient.status} />
            </TableCell>
            <TableCell className="text-right">
              <PatientActions patient={patient} onOpen={onOpen} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function PatientFact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-w-0 gap-0.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="min-w-0 font-semibold wrap-break-word text-navy">
        {children}
      </dd>
    </div>
  );
}

export function PatientsGrid({
  patients,
  onOpen,
}: {
  patients: Patient[];
  onOpen: OpenPatient;
}) {
  return (
    <ul className="grid gap-3 bg-offwhite/55 p-3 @min-[33rem]:grid-cols-2 @min-[50rem]:grid-cols-3 @min-[77rem]:grid-cols-4 sm:p-5">
      {patients.map((patient) => (
        <li
          key={patient.id}
          className="flex min-w-0 flex-col rounded-lg border border-border/80 bg-surface transition-colors duration-(--time-hover) hover:border-sage"
        >
          <div className="flex min-w-0 items-start gap-2.5 p-3.5 pb-0">
            <PatientAvatar patient={patient} className="size-10" />
            <div className="min-w-0 flex-1">
              <h3
                className="truncate text-sm font-bold text-navy"
                title={patient.fullName}
              >
                {patient.fullName}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {ageLabel(patient.birthDate)} · {patient.code}
              </p>
            </div>
            <PatientActions patient={patient} onOpen={onOpen} />
          </div>
          <div className="px-3.5 py-2">
            <PatientStatusBadge status={patient.status} />
          </div>
          <dl className="grid flex-1 gap-2.5 px-3.5 pb-3.5 text-xs">
            <PatientFact label="Responsável principal">
              {guardians[patient.primaryGuardianId].name}
            </PatientFact>
            <PatientFact label="Fisioterapeuta">
              {professionals[patient.primaryProfessionalId].name}
            </PatientFact>
            <PatientFact label="Última sessão">
              <PatientDate date={patient.lastSessionDate} />
            </PatientFact>
          </dl>
          <div className="border-t border-border/70 px-3 py-1.5">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-haspopup="dialog"
              className="h-9 w-full justify-between px-1.5 text-navy"
              onClick={(event) =>
                onOpen("details", patient, event.currentTarget)
              }
            >
              Visualizar paciente <ArrowRight aria-hidden />
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
