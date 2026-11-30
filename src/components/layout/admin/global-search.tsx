"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ContactRound, Search, Stethoscope, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { guardians } from "@/mocks/guardians";
import { usePatients } from "@/features/patients/hooks/use-patients";
import { patientPath } from "@/features/patients/lib/patient-utils";
import { professionals } from "@/mocks/professionals";
import { adminModules, adminOverview } from "./admin-navigation";
import { normalizeSearch } from "./search-text";

const staticGroups = [
  {
    label: "Fisioterapeutas",
    items: Object.values(professionals).map(({ name }) => ({
      label: name,
      path: adminModules.fisioterapeutas.path,
      Icon: Stethoscope,
    })),
  },
  {
    label: "Responsáveis",
    items: Object.values(guardians).map(({ name }) => ({
      label: name,
      path: adminModules.responsaveis.path,
      Icon: ContactRound,
    })),
  },
  {
    label: "Módulos administrativos",
    items: [adminOverview, ...Object.values(adminModules)],
  },
];

export function GlobalSearch() {
  const router = useRouter();
  const { patients } = usePatients();
  const groups = [
    {
      label: "Pacientes",
      items: patients.map(({ id, fullName, code }) => ({
        label: fullName,
        detail: code,
        path: patientPath(id),
        Icon: UsersRound,
      })),
    },
    ...staticGroups.map(({ label, items }) => ({
      label,
      items: items.map((item) => ({ ...item, detail: undefined })),
    })),
  ];
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k" &&
        !event.repeat
      ) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger
          render={
            <DialogTrigger
              render={
                <Button
                  ref={triggerRef}
                  variant="outline"
                  aria-label="Busca global"
                  className="size-9 gap-2 border-transparent px-0 font-medium text-muted-foreground sm:h-9 sm:w-auto sm:min-w-44 sm:justify-start sm:border-border sm:bg-background sm:px-2.5 lg:min-w-56"
                />
              }
            />
          }
        >
          <Search aria-hidden className="size-4" strokeWidth={1.75} />
          <span className="hidden flex-1 text-left sm:inline">
            Buscar na plataforma
          </span>
          <kbd
            aria-hidden
            className="hidden rounded border border-border bg-surface px-1.5 text-[0.625rem] font-semibold text-muted-foreground lg:inline"
          >
            Ctrl K
          </kbd>
        </TooltipTrigger>
        <TooltipContent>Busca global</TooltipContent>
      </Tooltip>
      <DialogContent
        initialFocus={inputRef}
        finalFocus={triggerRef}
        className="top-[min(16vh,8rem)] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-lg"
        showCloseButton={false}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Busca global</DialogTitle>
          <DialogDescription>
            Pesquise nos dados de demonstração do Diário Terapêutico.
          </DialogDescription>
        </DialogHeader>
        <Command
          className="p-2"
          filter={(value, query) =>
            Number(normalizeSearch(value).includes(normalizeSearch(query)))
          }
        >
          <CommandInput
            ref={inputRef}
            aria-label="Pesquisar na plataforma"
            placeholder="Pesquise pessoas ou módulos…"
            className="text-base sm:text-sm"
          />
          <CommandList className="mt-2 max-h-[min(60dvh,24rem)]">
            <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
            {groups.map((group) => (
              <CommandGroup key={group.label} heading={group.label}>
                {group.items.map(({ path, label, Icon, detail }) => (
                  <CommandItem
                    key={`${path}:${label}:${detail ?? ""}`}
                    value={detail ? `${label} ${detail}` : label}
                    className="min-h-9"
                    onSelect={() => {
                      setOpen(false);
                      router.push(path);
                    }}
                  >
                    <Icon
                      aria-hidden
                      strokeWidth={1.75}
                      className="text-sage-deep"
                    />{" "}
                    {label}
                    {detail && (
                      <span className="ml-auto text-xs text-muted-foreground">
                        {detail}
                      </span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
