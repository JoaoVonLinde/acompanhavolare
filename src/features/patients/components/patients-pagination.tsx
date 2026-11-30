import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PatientSelect } from "./patients-toolbar";

const sizes = ["10", "20", "50"].map((value) => ({ value, label: value }));

export function PatientsPagination({
  page,
  pages,
  size,
  total,
  onPage,
  onSize,
}: {
  page: number;
  pages: number;
  size: number;
  total: number;
  onPage: (page: number) => void;
  onSize: (size: number) => void;
}) {
  const first = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from(
    { length: Math.min(5, pages) },
    (_, index) => first + index,
  );
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-border/80 px-3 py-3 text-xs text-muted-foreground sm:px-5">
      <p role="status" className="tabular-nums">
        {total
          ? `Mostrando ${(page - 1) * size + 1}–${Math.min(page * size, total)} de ${total} ${total === 1 ? "paciente" : "pacientes"}`
          : "0 pacientes encontrados"}
      </p>
      <div className="flex items-center gap-1.5">
        <span className="hidden @min-[25rem]:inline">Por página</span>
        <PatientSelect
          label="Registros por página"
          options={sizes}
          value={String(size)}
          onChange={(value) => onSize(Number(value))}
          className="h-8 px-2 data-[size=default]:h-8"
        />
      </div>
      <Pagination className="mx-0 w-full justify-start @min-[45rem]:ml-auto @min-[45rem]:w-auto">
        <PaginationContent>
          <PaginationItem>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="size-8"
                    aria-label="Página anterior"
                    disabled={page === 1}
                    onClick={() => onPage(page - 1)}
                  />
                }
              >
                <ChevronLeft aria-hidden />
              </TooltipTrigger>
              <TooltipContent>Página anterior</TooltipContent>
            </Tooltip>
          </PaginationItem>
          {numbers.map((number) => (
            <PaginationItem key={number}>
              <Button
                variant={page === number ? "secondary" : "ghost"}
                size="icon-sm"
                className="size-8 tabular-nums"
                aria-label={`Página ${number}`}
                aria-current={page === number ? "page" : undefined}
                onClick={() => onPage(number)}
              >
                {number}
              </Button>
            </PaginationItem>
          ))}
          <PaginationItem>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="size-8"
                    aria-label="Próxima página"
                    disabled={page >= pages}
                    onClick={() => onPage(page + 1)}
                  />
                }
              >
                <ChevronRight aria-hidden />
              </TooltipTrigger>
              <TooltipContent>Próxima página</TooltipContent>
            </Tooltip>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
