"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowDownUp,
  ArrowUp,
  Ellipsis,
  Eye,
  History,
  Pencil,
} from "lucide-react";
import { FadeIn } from "@/components/animations";
import { adminModules } from "@/components/layout/admin/admin-navigation";
import { normalizeSearch } from "@/components/layout/admin/search-text";
import {
  EmptyState,
  SearchInput,
  StatusBadge,
} from "@/components/shared/primitives";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { patients } from "@/mocks/patients";
import type { Patient } from "@/types/dashboard";

const avatarStyles: Record<Patient["avatarTone"], string> = {
  sage: "bg-sage-soft text-sage-deep",
  navy: "bg-navy-soft text-information",
  sand: "bg-sand-soft text-navy",
  rose: "bg-error-surface text-error",
  amber: "bg-warning-surface text-warning",
};

const statusOptions = [
  { value: "all", label: "Todos os status" },
  { value: "Ativo", label: "Ativo" },
  { value: "Inativo", label: "Inativo" },
] as const;

type SortOrder = "none" | "ascending" | "descending";
type PatientRecord = (typeof patients)[number];
type View = { patient: PatientRecord; type: "overview" | "history" };

function SessionDate({ isoDate }: { isoDate: string }) {
  const [year, month, day] = isoDate.split("-");
  return (
    <time dateTime={isoDate} className="tabular-nums">
      {day}/{month}/{year}
    </time>
  );
}

export function RecentPatients() {
  const [query, setQuery] = useState("");
  const [status, setStatus] =
    useState<(typeof statusOptions)[number]["value"]>("all");
  const [sort, setSort] = useState<SortOrder>("none");
  const [selected, setSelected] = useState<string>();
  const [view, setView] = useState<View>();
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const menuButton = useRef<HTMLButtonElement | null>(null);
  const patientPath = adminModules.pacientes.path;

  const matches = patients.filter(
    ({ name, status: patientStatus }) =>
      normalizeSearch(name).includes(normalizeSearch(query)) &&
      (status === "all" || patientStatus === status),
  );
  if (sort !== "none") {
    matches.sort(
      (first, second) =>
        first.name.localeCompare(second.name, "pt-BR") *
        (sort === "ascending" ? 1 : -1),
    );
  }

  const SortIcon = {
    none: ArrowDownUp,
    ascending: ArrowUp,
    descending: ArrowDown,
  }[sort];

  function showPatient(
    patient: PatientRecord,
    type: View["type"],
    trigger: HTMLButtonElement | null,
  ) {
    returnFocus.current = trigger;
    setSelected(patient.id);
    setView({ patient, type });
  }

  return (
    <section
      aria-labelledby="recent-patients-title"
      className="min-w-0 rounded-xl border border-border/80 bg-surface"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-5">
        <div>
          <h2
            id="recent-patients-title"
            className="text-lg leading-snug font-bold tracking-[-0.025em] text-navy"
          >
            Pacientes recentes
          </h2>
          <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
            Consulte os pacientes adicionados recentemente à plataforma.
          </p>
        </div>
        <Link
          href={patientPath}
          className={buttonVariants({
            variant: "outline",
            className: "h-8 border-border px-2.5 text-xs",
          })}
        >
          Ver todos os pacientes
        </Link>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 py-3.5 sm:px-5">
        <SearchInput
          label="Buscar por paciente"
          placeholder="Buscar paciente…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 sm:max-w-60 [&_input]:h-9 [&_input]:border-border [&_input]:text-base [&_input]:sm:text-sm"
        />
        <Select
          items={statusOptions}
          value={status}
          onValueChange={(value) => {
            if (value) setStatus(value);
          }}
        >
          <SelectTrigger
            aria-label="Filtrar por status"
            className="h-9 border-border px-2.5 text-xs sm:text-sm"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            {statusOptions.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span role="status" className="sr-only">
          {matches.length}{" "}
          {matches.length === 1
            ? "paciente encontrado"
            : "pacientes encontrados"}
        </span>
      </div>

      {matches.length ? (
        <Table
          className="min-w-[43.5rem] border-t text-[0.8125rem] [&_td]:px-2.5 [&_td]:py-2.5 [&_th]:px-2.5 [&_tr>*:first-child]:pl-4 [&_tr>*:last-child]:pr-4"
          scrollLabel="Tabela de pacientes recentes com rolagem horizontal"
        >
          <caption className="sr-only">Pacientes recentes</caption>
          <TableHeader className="bg-offwhite">
            <TableRow className="hover:bg-transparent">
              <TableHead scope="col" aria-sort={sort} className="h-9">
                <button
                  type="button"
                  onClick={() =>
                    setSort((value) =>
                      value === "ascending" ? "descending" : "ascending",
                    )
                  }
                  className="inline-flex min-h-8 items-center gap-1.5 rounded text-xs font-bold"
                >
                  Paciente{" "}
                  <SortIcon
                    aria-hidden
                    className="size-3.5 text-muted-foreground"
                    strokeWidth={1.75}
                  />
                  <span className="sr-only">
                    {sort === "ascending"
                      ? ", ordenar de Z a A"
                      : ", ordenar de A a Z"}
                  </span>
                </button>
              </TableHead>
              <TableHead scope="col" className="h-9 text-xs">
                Idade
              </TableHead>
              <TableHead scope="col" className="h-9 text-xs">
                Responsável
              </TableHead>
              <TableHead scope="col" className="h-9 text-xs">
                Fisioterapeuta
              </TableHead>
              <TableHead scope="col" className="h-9 text-xs">
                Última sessão
              </TableHead>
              <TableHead scope="col" className="h-9 text-xs">
                Status
              </TableHead>
              <TableHead scope="col" className="h-9 text-right text-xs">
                Ações
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches.map((patient) => (
              <TableRow
                key={patient.id}
                data-state={selected === patient.id ? "selected" : undefined}
                className="border-border/65 text-muted-foreground duration-(--time-hover) hover:bg-offwhite data-[state=selected]:bg-sage-soft/60"
              >
                <TableCell>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) =>
                      showPatient(patient, "overview", event.currentTarget)
                    }
                    className="flex items-center gap-2 rounded font-bold text-navy hover:underline hover:underline-offset-4"
                  >
                    <Avatar aria-hidden className="size-7">
                      <AvatarFallback
                        className={`${avatarStyles[patient.avatarTone]} text-[0.625rem] font-bold`}
                      >
                        {patient.initials}
                      </AvatarFallback>
                    </Avatar>
                    {patient.name}
                  </button>
                </TableCell>
                <TableCell>{patient.age} anos</TableCell>
                <TableCell>{patient.guardian.name}</TableCell>
                <TableCell>{patient.professional.name}</TableCell>
                <TableCell>
                  <SessionDate isoDate={patient.lastSession} />
                </TableCell>
                <TableCell>
                  <StatusBadge
                    tone={patient.status === "Ativo" ? "success" : "neutral"}
                  >
                    {patient.status}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Ações para ${patient.name}`}
                                onClick={(event) => {
                                  menuButton.current = event.currentTarget;
                                }}
                                onFocus={(event) => {
                                  menuButton.current = event.currentTarget;
                                }}
                              />
                            }
                          />
                        }
                      >
                        <Ellipsis aria-hidden className="size-4" />
                      </TooltipTrigger>
                      <TooltipContent>Ações do paciente</TooltipContent>
                    </Tooltip>
                    <DropdownMenuContent align="end" className="min-w-44">
                      <DropdownMenuItem
                        onClick={() =>
                          showPatient(patient, "overview", menuButton.current)
                        }
                      >
                        <Eye aria-hidden /> Visualizar paciente
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          showPatient(patient, "history", menuButton.current)
                        }
                      >
                        <History aria-hidden /> Consultar histórico
                      </DropdownMenuItem>
                      <DropdownMenuItem render={<Link href={patientPath} />}>
                        <Pencil aria-hidden /> Editar cadastro
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <FadeIn timing="component" className="border-t p-4">
          <EmptyState
            title="Nenhum paciente encontrado"
            description="Altere a busca ou o filtro de status para ver outros pacientes."
            action={
              <Button
                variant="outline"
                className="border-border"
                onClick={() => {
                  setQuery("");
                  setStatus("all");
                }}
              >
                Limpar filtros
              </Button>
            }
          />
        </FadeIn>
      )}

      <Dialog
        open={!!view}
        onOpenChange={(open) => {
          if (!open) setView(undefined);
        }}
      >
        <DialogContent finalFocus={returnFocus} className="p-6">
          {view && (
            <>
              <DialogHeader className="pr-5">
                <DialogTitle className="text-2xl">
                  {view.patient.name}
                </DialogTitle>
                <DialogDescription>
                  {view.type === "history"
                    ? "Histórico demonstrativo de sessões"
                    : "Resumo do paciente de demonstração"}
                </DialogDescription>
              </DialogHeader>
              <dl className="grid grid-cols-2 gap-4 rounded-lg border border-border/70 bg-offwhite p-3">
                {view.type === "overview" && (
                  <>
                    <div>
                      <dt className="text-muted-foreground">Idade</dt>
                      <dd className="font-semibold">{view.patient.age} anos</dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Responsável</dt>
                      <dd className="font-semibold">
                        {view.patient.guardian.name}
                      </dd>
                    </div>
                  </>
                )}
                <div>
                  <dt className="text-muted-foreground">Fisioterapeuta</dt>
                  <dd className="font-semibold">
                    {view.patient.professional.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Última sessão</dt>
                  <dd className="font-semibold">
                    <SessionDate isoDate={view.patient.lastSession} />
                  </dd>
                </div>
              </dl>
              <Link
                href={patientPath}
                className={buttonVariants({
                  variant: "outline",
                  className: "w-fit border-border",
                })}
              >
                Abrir módulo de pacientes
              </Link>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
