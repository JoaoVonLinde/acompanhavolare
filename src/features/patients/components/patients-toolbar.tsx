import {
  ArrowDownUp,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SearchInput } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { professionals } from "@/mocks/professionals";
import { cn } from "@/lib/utils";
import {
  ageRanges,
  patientSortColumns,
  type PatientFilters,
  type PatientSort,
  type SortColumn,
} from "../lib/patient-filters";

export type PatientView = "table" | "cards";

type Option<T extends string> = { value: T; label: string };
const statusOptions: Option<PatientFilters["status"]>[] = [
  { value: "all", label: "Todos os status" },
  { value: "active", label: "Ativos" },
  { value: "inactive", label: "Inativos" },
];
const professionalOptions = [
  { value: "all", label: "Todos os profissionais" },
  ...Object.values(professionals)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
    .map(({ id, name }) => ({ value: id, label: name })),
];
const ageOptions: Option<PatientFilters["age"]>[] = [
  { value: "all", label: "Todas as idades" },
  ...Object.entries(ageRanges).map(([value, [from, to]]) => ({
    value: value as keyof typeof ageRanges,
    label: `${from} a ${to} anos`,
  })),
];
const sortLabels = {
  name: ["Nome · A a Z", "Nome · Z a A"],
  age: ["Idade · menor primeiro", "Idade · maior primeiro"],
  session: ["Sessão · mais antiga", "Sessão · mais recente"],
  status: ["Status · ativos primeiro", "Status · inativos primeiro"],
} as const;
const sortOptions = (Object.keys(patientSortColumns) as SortColumn[]).flatMap(
  (column) =>
    (["ascending", "descending"] as const).map((direction, index) => ({
      value: `${column}:${direction}`,
      label: sortLabels[column][index],
      sort: { column, direction },
    })),
);

export function PatientSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
    >
      <SelectTrigger
        aria-label={label}
        className={cn(
          "data-[size=default]:h-9 border-border text-xs",
          className,
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        align="start"
        alignItemWithTrigger={false}
        className="min-w-36"
      >
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function PatientsToolbar({
  query,
  onQuery,
  filters,
  onFilters,
  onClear,
  view,
  onView,
  sort,
  onSort,
}: {
  query: string;
  onQuery: (value: string) => void;
  filters: PatientFilters;
  onFilters: (filters: PatientFilters) => void;
  onClear: () => void;
  view: PatientView;
  onView: (view: PatientView) => void;
  sort: PatientSort;
  onSort: (sort: PatientSort) => void;
}) {
  const active = Object.values(filters).filter(
    (value) => value !== "all",
  ).length;
  const status = (className?: string) => (
    <PatientSelect
      label="Filtrar por status"
      options={statusOptions}
      value={filters.status}
      className={className}
      onChange={(value) => onFilters({ ...filters, status: value })}
    />
  );
  const professional = (className?: string) => (
    <PatientSelect
      label="Filtrar por fisioterapeuta"
      options={professionalOptions}
      value={filters.professional}
      className={className}
      onChange={(value) => onFilters({ ...filters, professional: value })}
    />
  );

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border/80 px-3 py-3.5 sm:px-5">
      <SearchInput
        label="Pesquisar pacientes"
        placeholder="Nome, vínculo ou código…"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        className="w-full min-w-0 @min-[45rem]:w-auto @min-[45rem]:flex-1 [&_input]:h-9 [&_input]:border-border"
      />
      {status("hidden @min-[38rem]:flex")}
      {professional("hidden @min-[38rem]:flex")}
      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="h-9 gap-1.5 border-border px-2.5 text-xs"
            />
          }
        >
          <SlidersHorizontal className="size-3.5" aria-hidden /> Filtros
          {active > 0 && (
            <span
              className="rounded-sm bg-sage-soft px-1.5 py-0.5 text-sage-deep"
              aria-label={`${active} filtros ativos`}
            >
              {active}
            </span>
          )}
        </PopoverTrigger>
        <PopoverContent align="start" className="gap-2.5">
          <PopoverTitle>Filtros de pacientes</PopoverTitle>
          <div className="grid gap-2.5">
            {status("w-full")}
            {professional("w-full")}
            <PatientSelect
              label="Filtrar por faixa etária"
              options={ageOptions}
              value={filters.age}
              className="w-full"
              onChange={(value) => onFilters({ ...filters, age: value })}
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-fit"
            disabled={!query && !active}
            onClick={onClear}
          >
            Limpar filtros
          </Button>
        </PopoverContent>
      </Popover>
      <div className="ml-auto flex items-center gap-1.5">
        <Popover>
          <Tooltip>
            <TooltipTrigger
              render={
                <PopoverTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-9 border-border"
                      aria-label="Ordenação"
                    />
                  }
                />
              }
            >
              <ArrowDownUp aria-hidden className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Ordenação</TooltipContent>
          </Tooltip>
          <PopoverContent align="end" className="gap-2.5">
            <PopoverTitle>Ordenação</PopoverTitle>
            <PatientSelect
              label="Ordenar pacientes"
              options={sortOptions}
              value={`${sort.column}:${sort.direction}`}
              className="w-full"
              onChange={(value) => {
                const option = sortOptions.find((item) => item.value === value);
                if (option) onSort(option.sort);
              }}
            />
          </PopoverContent>
        </Popover>
        <div
          role="group"
          aria-label="Modo de visualização"
          className="flex items-center rounded-lg border border-border bg-offwhite p-0.5"
        >
          {(
            [
              { value: "table", label: "Tabela", Icon: List },
              { value: "cards", label: "Cards", Icon: LayoutGrid },
            ] as const
          ).map(({ value, label, Icon }) => (
            <Tooltip key={value}>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={label}
                    aria-pressed={view === value}
                    onClick={() => onView(value)}
                    className="h-7 w-auto min-w-8 gap-1.5 px-1.5 text-xs aria-pressed:bg-surface aria-pressed:text-navy aria-pressed:ring-1 aria-pressed:ring-border @min-[49rem]:px-2"
                  />
                }
              >
                <Icon aria-hidden className="size-4" />{" "}
                <span className="hidden @min-[49rem]:inline">{label}</span>
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
      {(query || active > 0) && (
        <div className="w-full">
          <Button
            size="sm"
            variant="ghost"
            onClick={onClear}
            className="-ml-1 text-muted-foreground"
          >
            <X aria-hidden /> Limpar filtros
          </Button>
        </div>
      )}
    </div>
  );
}
