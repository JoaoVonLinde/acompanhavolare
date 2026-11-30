"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleHelp, Info, MoreHorizontal, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  EmptyState,
  ErrorState,
  IconButton,
  InfoCard,
  LoadingState,
  SearchInput,
  StatusBadge,
} from "@/components/shared/primitives";
import {
  AnimatedPresence,
  ContentTransition,
  FadeIn,
  Reveal,
  ScaleIn,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";

const dismissMessage = () => toast.info("Ação de demonstração");

export function Actions() {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-surface p-4 sm:p-6">
      <Button onClick={dismissMessage}>
        <Plus aria-hidden className="size-[18px]" /> Novo registro
      </Button>
      <Button variant="secondary" onClick={dismissMessage}>
        Revisar
      </Button>
      <Button variant="outline" onClick={dismissMessage}>
        Cancelar
      </Button>
      <Button variant="ghost" onClick={dismissMessage}>
        Ver detalhes
      </Button>
      <Button variant="destructive" onClick={dismissMessage}>
        Descartar
      </Button>
      <Button disabled>Indisponível</Button>
      <Tooltip>
        <TooltipTrigger
          render={
            <IconButton
              label="Ajuda"
              onClick={() =>
                toast.info("Precisa de ajuda?", {
                  description: "Este controle demonstra uma ação com ícone.",
                })
              }
            />
          }
        >
          <CircleHelp aria-hidden />
        </TooltipTrigger>
        <TooltipContent>Ajuda sobre ações</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function Cards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <InfoCard
        title="Resumo de sessão"
        description="Registro fictício para demonstrar uma superfície de conteúdo."
      >
        <Badge variant="outline">Exemplo</Badge>
      </InfoCard>
      <InfoCard
        title="Equipe de exemplo"
        description="As iniciais identificam as pessoas na ausência de foto."
      >
        <AvatarGroup role="group" aria-label="Equipe fictícia">
          <Avatar size="lg">
            <AvatarFallback role="img" aria-label="Ana Lima">
              AL
            </AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback role="img" aria-label="Bruno Reis">
              BR
            </AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback role="img" aria-label="Clara Dias">
              CD
            </AvatarFallback>
          </Avatar>
        </AvatarGroup>
      </InfoCard>
    </div>
  );
}

const statuses = [
  ["success", "Concluído"],
  ["warning", "Em revisão"],
  ["error", "Requer atenção"],
  ["information", "Agendado"],
  ["neutral", "Rascunho"],
] as const;

export function Statuses() {
  return (
    <div className="flex flex-wrap gap-2 rounded-xl border bg-surface p-4 sm:p-6">
      {statuses.map(([tone, label]) => (
        <StatusBadge key={tone} tone={tone}>
          {label}
        </StatusBadge>
      ))}
    </div>
  );
}

const records = [
  ["Sessão A", "18/11/2026", 0],
  ["Orientação A", "19/11/2026", 1],
  ["Sessão B", "23/11/2026", 3],
  ["Orientação B", "25/11/2026", 4],
] as const;

export function TableExample() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const normalized = query
    .trim()
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
  const matches = records.filter(([name]) =>
    name
      .toLocaleLowerCase("pt-BR")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .includes(normalized),
  );
  const pageCount = Math.ceil(matches.length / 2);
  return (
    <div className="space-y-4">
      <SearchInput
        label="Buscar registros fictícios"
        value={query}
        placeholder="Buscar por título"
        onChange={(event) => {
          setQuery(event.target.value);
          setPage(1);
        }}
        className="max-w-xs"
      />
      <div className="overflow-hidden rounded-xl border bg-surface">
        <Table scrollLabel="Tabela de registros fictícios">
          <TableCaption className="m-0 p-3">Registros fictícios</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Registro</TableHead>
              <TableHead scope="col">Data</TableHead>
              <TableHead scope="col">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches
              .slice((page - 1) * 2, page * 2)
              .map(([name, date, status]) => (
                <TableRow key={name}>
                  <TableCell className="font-semibold">{name}</TableCell>
                  <TableCell className="tabular-nums">{date}</TableCell>
                  <TableCell>
                    <StatusBadge tone={statuses[status][0]}>
                      {statuses[status][1]}
                    </StatusBadge>
                  </TableCell>
                </TableRow>
              ))}
            {!matches.length && (
              <TableRow>
                <TableCell colSpan={3}>Nenhum registro encontrado.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <span role="status" className="sr-only">
        {pageCount
          ? `Página ${page} de ${pageCount}. ${matches.length} registros encontrados.`
          : "Nenhum registro encontrado."}
      </span>
      {pageCount > 1 && (
        <Pagination
          className="justify-start"
          aria-label="Páginas de registros fictícios"
        >
          <PaginationContent>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (number) => (
                <PaginationItem key={number}>
                  <PaginationLink
                    href="#tabelas"
                    aria-label={`Página ${number}`}
                    isActive={page === number}
                    onClick={(event) => {
                      event.preventDefault();
                      setPage(number);
                    }}
                  >
                    {number}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}

export function Navigation() {
  return (
    <div className="space-y-5 rounded-xl border bg-surface p-4 sm:p-6">
      <Breadcrumb aria-label="Trilha de navegação">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Início</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Design System</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Separator />
      <Tabs defaultValue="resumo">
        <TabsList aria-label="Seções do registro">
          <TabsTrigger value="resumo">Resumo</TabsTrigger>
          <TabsTrigger value="orientacoes">Orientações</TabsTrigger>
        </TabsList>
        <TabsContent
          value="resumo"
          className="pt-3 text-sm text-muted-foreground"
        >
          Síntese de uma sessão fictícia.
        </TabsContent>
        <TabsContent
          value="orientacoes"
          className="pt-3 text-sm text-muted-foreground"
        >
          Espaço para orientações da equipe à família.
        </TabsContent>
      </Tabs>
      <Separator />
      <Accordion>
        <AccordionItem value="index">
          <AccordionTrigger>Como navegar pelo catálogo?</AccordionTrigger>
          <AccordionContent>
            Selecione uma seção no índice lateral. No celular, use o botão
            Seções no cabeçalho.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function Overlays() {
  return (
    <div className="flex flex-wrap gap-3 rounded-xl border bg-surface p-4 sm:p-6">
      <Dialog>
        <DialogTrigger render={<Button />}>Abrir modal</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resumo da sessão</DialogTitle>
            <DialogDescription>
              Prévia de conteúdo em uma janela modal.
            </DialogDescription>
          </DialogHeader>
          <p>Sessão A · Registro fictício</p>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Concluir
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="outline" />}>
          Testar confirmação
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Descartar o exemplo?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação simula o descarte de um registro fictício.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => toast.success("Descarte simulado")}
            >
              Descartar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          Abrir painel
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Detalhes do registro</SheetTitle>
            <SheetDescription>
              Informações complementares sobre a Sessão A.
            </SheetDescription>
          </SheetHeader>
          <p className="px-4 text-sm text-muted-foreground">
            Este painel usa um registro fictício.
          </p>
        </SheetContent>
      </Sheet>
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" />}>
          Ver contexto
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Dados fictícios</PopoverTitle>
            <PopoverDescription>
              Todos os registros desta página são exemplos.
            </PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" />}>
          <MoreHorizontal aria-hidden /> Opções
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => toast.info("Visualização simulada")}>
            Visualizar
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => toast.success("Duplicação simulada")}
          >
            Duplicar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function Feedback() {
  return (
    <div className="space-y-5 rounded-xl border bg-surface p-4 sm:p-6">
      <Alert className="border-information/20 bg-information-surface text-information">
        <Info aria-hidden />
        <AlertTitle>Amostras fictícias</AlertTitle>
        <AlertDescription className="text-information">
          Use dados de exemplo ao testar os componentes.
        </AlertDescription>
      </Alert>
      <Progress value={75}>
        <ProgressLabel>Etapas demonstradas</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          onClick={() => toast.success("Exemplo concluído")}
        >
          Sucesso
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning("Há campos para revisar")}
        >
          Atenção
        </Button>
        <Button
          variant="destructive"
          onClick={() => toast.error("Falha simulada no registro")}
        >
          Erro
        </Button>
        <Button
          variant="ghost"
          onClick={() => toast.info("Registro de demonstração")}
        >
          Informação
        </Button>
      </div>
    </div>
  );
}

export function States() {
  const [state, setState] = useState<"error" | "empty">("error");
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <EmptyState
        title="Nenhum registro"
        description="Os registros do exemplo aparecerão aqui após a simulação."
        action={
          <Button
            variant="outline"
            onClick={() => toast.info("Inclusão simulada")}
          >
            Simular inclusão
          </Button>
        }
      />
      {state === "error" ? (
        <ErrorState
          title="Falha ao carregar"
          description="Uma falha de demonstração interrompeu a leitura."
          action={
            <Button variant="outline" onClick={() => setState("empty")}>
              Tentar novamente
            </Button>
          }
        />
      ) : (
        <EmptyState
          title="Carregamento concluído"
          description="A amostra está vazia."
          action={
            <Button variant="ghost" onClick={() => setState("error")}>
              Simular falha
            </Button>
          }
        />
      )}
      <LoadingState label="Amostra de carregamento" />
    </div>
  );
}

const motionOptions = [
  ["FadeIn", FadeIn],
  ["SlideIn", SlideIn],
  ["ScaleIn", ScaleIn],
  ["Reveal", Reveal],
] as const;

export function Animations() {
  const [iteration, setIteration] = useState(0);
  const [alternative, setAlternative] = useState(false);
  return (
    <div className="space-y-5 rounded-xl border bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={() => setIteration((value) => value + 1)}
        >
          Repetir entradas
        </Button>
        <Button
          variant="secondary"
          onClick={() => setAlternative((value) => !value)}
        >
          Alternar conteúdo
        </Button>
      </div>
      <div key={iteration} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {motionOptions.map(([name, Component]) => (
          <Component
            key={name}
            className="rounded-lg bg-secondary p-3 text-sm font-semibold text-secondary-foreground"
          >
            {name}
          </Component>
        ))}
        <StaggerContainer className="col-span-full flex flex-wrap gap-2">
          {["Stagger · 1", "Stagger · 2", "Stagger · 3"].map((name) => (
            <StaggerItem
              key={name}
              className="rounded-lg bg-muted p-3 text-xs font-semibold"
            >
              {name}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      <div
        aria-live="polite"
        className="min-h-10 text-sm text-muted-foreground"
      >
        <AnimatedPresence mode="wait">
          <ContentTransition key={String(alternative)}>
            {alternative ? "Orientações da sessão" : "Resumo da sessão"}
          </ContentTransition>
        </AnimatedPresence>
      </div>
    </div>
  );
}
