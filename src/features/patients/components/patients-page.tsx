"use client";

import { useRef, useState } from "react";
import {
  Ellipsis,
  Plus,
  RotateCcw,
  UserRoundCheck,
  UserRoundMinus,
  UsersRound,
} from "lucide-react";
import { toast } from "sonner";
import {
  AnimatedPresence,
  ContentTransition,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { EmptyState } from "@/components/shared/primitives";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Patient } from "@/types/patient";
import { usePatients } from "../hooks/use-patients";
import {
  defaultFilters,
  filterPatients,
  type PatientFilters,
  type PatientSort,
  type SortColumn,
} from "../lib/patient-filters";
import { patientsPath } from "../lib/patient-utils";
import type { PatientFormValues } from "../schemas/patient.schema";
import { PatientDetailsSheet } from "./patient-details-sheet";
import { PatientFormSheet } from "./patient-form";
import {
  PatientsGrid,
  PatientsTable,
  type OpenPatient,
} from "./patient-presentation";
import { PatientsPagination } from "./patients-pagination";
import { PatientsToolbar, type PatientView } from "./patients-toolbar";

type ModalKind = "form" | "details" | "status" | "restore";
type Modal = { kind: ModalKind; id?: string; open: boolean };

function PatientMetrics({ total, active }: { total: number; active: number }) {
  const metrics = [
    {
      label: "Total de pacientes",
      count: total,
      Icon: UsersRound,
      tone: "bg-navy-soft text-navy",
    },
    {
      label: "Pacientes ativos",
      count: active,
      Icon: UserRoundCheck,
      tone: "bg-sage-soft text-sage-deep",
    },
    {
      label: "Pacientes inativos",
      count: total - active,
      Icon: UserRoundMinus,
      tone: "bg-sand-soft text-navy",
    },
  ];
  return (
    <section aria-label="Indicadores de pacientes">
      <StaggerContainer className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {metrics.map(({ label, count, Icon, tone }) => (
          <StaggerItem key={label} className="min-w-0">
            <div className="flex h-full min-w-0 flex-col items-start gap-2.5 rounded-xl border border-border/80 bg-surface p-2.5 sm:flex-row sm:items-center sm:gap-3.5 sm:p-4">
              <div
                className={`grid size-7 shrink-0 place-items-center rounded-lg sm:size-10 ${tone}`}
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.75}
                  className="size-4 sm:size-5"
                />
              </div>
              <div className="flex min-w-0 flex-col sm:gap-0.5">
                <p className="min-h-7 text-[0.6875rem] leading-tight font-semibold text-muted-foreground sm:min-h-0 sm:text-xs">
                  {label}
                </p>
                <p className="text-xl leading-snug font-bold tracking-tight text-navy tabular-nums sm:text-[1.75rem]">
                  {count}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

export function PatientsPage({
  createOnOpen,
  editId,
}: {
  createOnOpen: boolean;
  editId?: string;
}) {
  const { patients, ready, savePatient, setPatientStatus, restorePatients } =
    usePatients();
  const mobile = useIsMobile();
  const [preferredView, setPreferredView] = useState<PatientView>();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState<PatientSort>({
    column: "name",
    direction: "ascending",
  });
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [modal, setModal] = useState<Modal>({
    kind: "form",
    id: editId,
    open: createOnOpen || Boolean(editId),
  });
  const newButton = useRef<HTMLButtonElement>(null);
  const demoButton = useRef<HTMLButtonElement>(null);
  const origin = useRef<HTMLElement | null>(null);

  const view = preferredView ?? (mobile ? "cards" : "table");
  const selected = patients.find(({ id }) => id === modal.id);
  const filtered = filterPatients(patients, query, filters, sort);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * size, currentPage * size);
  const active = patients.filter(({ status }) => status === "active").length;
  const emptyTitle =
    patients.length === 0
      ? "Nenhum paciente cadastrado"
      : query.trim()
        ? "Nenhum resultado encontrado"
        : "Nenhum paciente corresponde aos filtros";

  function clearFilters() {
    setQuery("");
    setFilters(defaultFilters);
    setPage(1);
  }

  function changeFilters(value: PatientFilters) {
    setFilters(value);
    setPage(1);
  }

  function changeSort(value: PatientSort) {
    setSort(value);
    setPage(1);
  }

  function sortColumn(column: SortColumn) {
    changeSort({
      column,
      direction:
        sort.column === column && sort.direction === "ascending"
          ? "descending"
          : "ascending",
    });
  }

  function openModal(
    kind: ModalKind,
    id?: string,
    element: HTMLElement | null = null,
  ) {
    origin.current = element;
    setModal({ kind, id, open: true });
  }

  const openPatient: OpenPatient = (action, patient, element) =>
    openModal(action === "edit" ? "form" : action, patient.id, element);

  function closeModal() {
    setModal((current) => ({ ...current, open: false }));
    const params = new URLSearchParams(window.location.search);
    if (params.has("acao") || params.has("editar")) {
      window.history.replaceState(null, "", patientsPath);
    }
  }

  function finalFocus() {
    return origin.current?.isConnected ? origin.current : newButton.current;
  }

  function submit(values: PatientFormValues) {
    savePatient(values, selected?.id);
    if (!selected) {
      clearFilters();
      changeSort({ column: "name", direction: "ascending" });
      const ordered = filterPatients(patients, "", defaultFilters, {
        column: "name",
        direction: "ascending",
      });
      const position = ordered.findIndex(
        (patient) =>
          patient.fullName.localeCompare(values.fullName, "pt-BR") >= 0,
      );
      setPage(
        Math.floor((position < 0 ? ordered.length : position) / size) + 1,
      );
    } else {
      setPage(
        Math.min(
          currentPage,
          Math.max(
            1,
            Math.ceil(
              filterPatients(
                patients.map((patient) =>
                  patient.id === selected.id
                    ? { ...patient, ...values }
                    : patient,
                ),
                query,
                filters,
                sort,
              ).length / size,
            ),
          ),
        ),
      );
    }
    closeModal();
    toast.success(
      selected
        ? "Cadastro atualizado com sucesso."
        : "Paciente cadastrado com sucesso.",
      { description: "Ambiente demonstrativo" },
    );
  }

  function confirm() {
    if (modal.kind === "restore") {
      restorePatients();
      clearFilters();
      toast.success("Dados demonstrativos restaurados.");
    } else if (selected) {
      const status = selected.status === "active" ? "inactive" : "active";
      setPatientStatus(selected.id, status);
      const removed = filters.status !== "all";
      setPage(
        Math.min(
          currentPage,
          Math.max(1, Math.ceil((filtered.length - Number(removed)) / size)),
        ),
      );
      toast.success(
        status === "active"
          ? "Paciente reativado com sucesso."
          : "Paciente desativado com sucesso.",
      );
    }
    closeModal();
  }

  const restoring = modal.kind === "restore";
  const activating = selected?.status === "inactive";
  const confirmLabel = restoring
    ? "Restaurar dados"
    : activating
      ? "Ativar paciente"
      : "Desativar paciente";

  return (
    <div className="space-y-4 sm:space-y-5">
      <SlideIn>
        <header className="flex flex-wrap items-end justify-between gap-3 border-b border-border/80 pb-4 sm:gap-4">
          <div>
            <p className="mb-1.5 flex items-center gap-2 text-[0.6875rem] font-bold tracking-[0.15em] text-sage-deep uppercase sm:text-xs">
              <span
                aria-hidden
                className="h-0.5 w-5 rounded-full bg-sage-deep"
              />{" "}
              Gerenciamento clínico
            </p>
            <h1 className="font-heading text-editorial text-navy">Pacientes</h1>
            <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
              Gerencie os pacientes, acompanhe seus cadastros e organize os
              vínculos com responsáveis e profissionais.
            </p>
          </div>
          <Button
            ref={newButton}
            onClick={(event) =>
              openModal("form", undefined, event.currentTarget)
            }
            aria-haspopup="dialog"
          >
            <Plus aria-hidden /> Novo paciente
          </Button>
        </header>
      </SlideIn>
      <PatientMetrics total={patients.length} active={active} />
      <section
        aria-labelledby="patients-list-title"
        className="@container min-w-0 rounded-xl border border-border/80 bg-surface"
      >
        <header className="flex items-start justify-between gap-2 px-3 pt-4 sm:px-5">
          <div>
            <h2
              id="patients-list-title"
              className="text-lg leading-tight font-bold tracking-tight text-navy"
            >
              Todos os pacientes
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {patients.length === 1
                ? "1 paciente cadastrado"
                : `${patients.length} pacientes cadastrados`}
            </p>
          </div>
          <DropdownMenu>
            <Tooltip>
              <TooltipTrigger
                render={
                  <DropdownMenuTrigger
                    render={
                      <Button
                        ref={demoButton}
                        variant="ghost"
                        size="icon-sm"
                        className="size-9 text-muted-foreground"
                        aria-label="Opções da demonstração"
                      />
                    }
                  />
                }
              >
                <Ellipsis aria-hidden className="size-4" />
              </TooltipTrigger>
              <TooltipContent>Opções da demonstração</TooltipContent>
            </Tooltip>
            <DropdownMenuContent
              align="end"
              className="min-w-52 duration-[180ms]"
            >
              <DropdownMenuItem
                onClick={() =>
                  openModal("restore", undefined, demoButton.current)
                }
              >
                <RotateCcw aria-hidden /> Restaurar dados demonstrativos
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <PatientsToolbar
          query={query}
          onQuery={(value) => {
            setQuery(value);
            setPage(1);
          }}
          filters={filters}
          onFilters={changeFilters}
          onClear={clearFilters}
          view={view}
          onView={setPreferredView}
          sort={sort}
          onSort={changeSort}
        />
        <AnimatedPresence mode="wait">
          {visible.length ? (
            <ContentTransition key={view}>
              {view === "table" ? (
                <PatientsTable
                  patients={visible}
                  sort={sort}
                  onSort={sortColumn}
                  onOpen={openPatient}
                />
              ) : (
                <PatientsGrid patients={visible} onOpen={openPatient} />
              )}
            </ContentTransition>
          ) : (
            <ContentTransition key="empty" className="p-3 sm:p-5">
              <EmptyState
                title={emptyTitle}
                description={
                  patients.length
                    ? "Ajuste a pesquisa ou limpe os filtros para ver outros pacientes."
                    : "Cadastre um paciente para começar a organizar os vínculos."
                }
                action={
                  patients.length ? (
                    <Button variant="outline" onClick={clearFilters}>
                      Limpar filtros
                    </Button>
                  ) : (
                    <Button
                      onClick={(event) =>
                        openModal("form", undefined, event.currentTarget)
                      }
                    >
                      <Plus aria-hidden /> Novo paciente
                    </Button>
                  )
                }
              />
            </ContentTransition>
          )}
        </AnimatedPresence>
        <PatientsPagination
          page={currentPage}
          pages={pages}
          size={size}
          total={filtered.length}
          onPage={setPage}
          onSize={(value) => {
            setSize(value);
            setPage(1);
          }}
        />
      </section>
      <PatientFormSheet
        open={
          modal.open &&
          modal.kind === "form" &&
          (!modal.id || Boolean(selected))
        }
        patient={modal.kind === "form" ? selected : undefined}
        finalFocus={finalFocus}
        onClose={closeModal}
        onSave={submit}
      />
      {ready &&
        modal.open &&
        modal.kind === "form" &&
        modal.id &&
        !selected && (
          <p role="status" className="text-sm text-muted-foreground">
            O paciente indicado para edição não foi encontrado.
          </p>
        )}
      <PatientDetailsSheet
        open={modal.open && modal.kind === "details"}
        patient={selected}
        finalFocus={finalFocus}
        onClose={closeModal}
        onEdit={(patient: Patient) =>
          openModal("form", patient.id, origin.current)
        }
      />
      <AlertDialog
        open={modal.open && (restoring || modal.kind === "status")}
        onOpenChange={(value) => {
          if (!value) closeModal();
        }}
      >
        <AlertDialogContent finalFocus={finalFocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {restoring
                ? "Restaurar dados demonstrativos?"
                : `${confirmLabel}?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {restoring
                ? "Os cadastros e as alterações locais serão substituídos pela coleção original de pacientes fictícios."
                : activating
                  ? "O cadastro voltará à lista de pacientes ativos com os vínculos existentes."
                  : "O cadastro permanecerá disponível para consulta e poderá ser reativado posteriormente."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant={!restoring && !activating ? "destructive" : "default"}
              onClick={confirm}
            >
              {confirmLabel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
