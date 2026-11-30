"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CalendarDays,
  Grid2X2,
  Images,
  LayoutList,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { professionals } from "@/mocks/professionals";
import type { PublishedSession, TherapyMedia } from "@/types/guardian";
import { useGuardian } from "../../hooks/use-guardian";
import { longDate } from "../../lib/guardian-content";
import { EmptyNotice } from "../guardian-ui";
import { PatientSelector } from "../patient-selector";
import { filterField, PeriodFields } from "../period-fields";
import { TherapyFeed, type GalleryView } from "./therapy-feed";

type MediaFilter = "all" | TherapyMedia["type"];

const categories = [
  ["all", "Tudo"],
  ["photo", "Fotografias"],
  ["video", "Vídeos"],
] as const;
const modes = [
  ["feed", "Feed", LayoutList],
  ["grid", "Mosaico", Grid2X2],
  ["album", "Álbuns", CalendarDays],
] as const;

function setSessionQuery(id: string) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("sessionId", id);
  else url.searchParams.delete("sessionId");
  window.history.replaceState(null, "", url);
}

function GalleryContent({
  records,
  sessionId,
  initial,
}: {
  records: PublishedSession[];
  sessionId: string;
  initial: MediaFilter;
}) {
  const [category, setCategory] = useState<MediaFilter>(initial);
  const [view, setView] = useState<GalleryView>("feed");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [professional, setProfessional] = useState("");
  const sessionsWithMedia = records.filter(({ media }) => media.length > 0);
  const selected = records.find(
    ({ session }) => session.id === sessionId,
  )?.session;
  const years = [
    ...new Set(
      sessionsWithMedia.map(({ session }) => session.date.slice(0, 4)),
    ),
  ];
  const professionalIds = [
    ...new Set(sessionsWithMedia.map(({ session }) => session.professionalId)),
  ];
  const filtered = sessionsWithMedia
    .filter(
      ({ session }) =>
        (!sessionId || session.id === sessionId) &&
        (!month || session.date.slice(5, 7) === month) &&
        (!year || session.date.slice(0, 4) === year) &&
        (!professional || session.professionalId === professional),
    )
    .map((record) =>
      category === "all"
        ? record
        : {
            ...record,
            media: record.media.filter(({ type }) => type === category),
          },
    )
    .filter(({ media }) => media.length > 0)
    .sort((a, b) => b.session.createdAt.localeCompare(a.session.createdAt));
  const activeFilters = [month, year, professional, sessionId].filter(
    Boolean,
  ).length;

  return (
    <>
      <Collapsible className="mx-auto mb-5 max-w-[720px] rounded-2xl border border-sand bg-surface px-3 py-2.5 sm:mb-6 sm:px-4">
        <div
          role="group"
          aria-label="Tipo de mídia"
          className="grid grid-cols-3 gap-1 rounded-xl bg-sand-soft/80 p-1"
        >
          {categories.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => setCategory(value)}
              className={cn(
                "min-h-9 rounded-lg px-1.5 text-xs font-bold motion-safe:transition-colors sm:text-sm",
                category === value
                  ? "bg-navy text-white"
                  : "text-navy hover:bg-sage-soft",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1.5 gap-y-1 border-t border-sand/75 pt-2">
          <div
            role="group"
            aria-label="Modo de visualização"
            className="flex min-w-0 flex-wrap gap-0.5"
          >
            {modes.map(([value, label, Icon]) => (
              <button
                key={value}
                type="button"
                aria-pressed={view === value}
                onClick={() => setView(value)}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1 rounded-lg px-1.5 text-xs font-bold sm:gap-1.5 sm:px-3",
                  view === value
                    ? "bg-sage-soft text-sage-deep"
                    : "text-muted-foreground hover:text-navy",
                )}
              >
                <Icon aria-hidden className="size-3.5 shrink-0" /> {label}
              </button>
            ))}
          </div>
          <CollapsibleTrigger className="ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-lg px-1.5 text-xs font-bold text-navy hover:bg-sage-soft sm:px-3">
            <SlidersHorizontal aria-hidden className="size-3.5 shrink-0" />{" "}
            <span className="max-[360px]:sr-only">Filtros</span>
            {activeFilters > 0 && (
              <span className="rounded-full bg-sage-soft px-1.5 text-sage-deep">
                {activeFilters}
              </span>
            )}
          </CollapsibleTrigger>
        </div>
        {sessionId && (
          <div
            className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-sage-soft px-2.5 py-1 text-xs font-bold text-sage-deep"
            aria-live="polite"
          >
            <span className="min-w-0">
              {selected
                ? `Atendimento: ${selected.title}`
                : "Atendimento indisponível para este paciente"}
            </span>
            <button
              type="button"
              onClick={() => setSessionQuery("")}
              className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-surface"
              aria-label="Remover filtro por atendimento"
            >
              <X aria-hidden className="size-4" />
            </button>
          </div>
        )}
        <CollapsibleContent>
          <div className="mt-2 grid grid-cols-2 gap-2.5 rounded-xl bg-offwhite p-3">
            <PeriodFields
              years={years}
              month={month}
              year={year}
              onMonth={setMonth}
              onYear={setYear}
            />
            <label className="col-span-2 block min-w-0 space-y-1 text-xs font-bold text-navy sm:col-span-1">
              <span>Atendimento</span>
              <select
                className={filterField}
                value={sessionId}
                onChange={(event) => setSessionQuery(event.target.value)}
              >
                <option value="">Todos</option>
                {sessionId &&
                  !sessionsWithMedia.some(
                    ({ session }) => session.id === sessionId,
                  ) && (
                    <option value={sessionId}>
                      {selected?.title ?? "Atendimento indisponível"}
                    </option>
                  )}
                {sessionsWithMedia.map(({ session }) => (
                  <option key={session.id} value={session.id}>
                    {session.title} · {longDate(session.date)}
                  </option>
                ))}
              </select>
            </label>
            <label className="col-span-2 block min-w-0 space-y-1 text-xs font-bold text-navy sm:col-span-1">
              <span>Fisioterapeuta</span>
              <select
                className={filterField}
                value={professional}
                onChange={(event) => setProfessional(event.target.value)}
              >
                <option value="">Todos</option>
                {professionalIds.map((id) => (
                  <option key={id} value={id}>
                    {professionals[id]?.name ?? "Equipe Volare"}
                  </option>
                ))}
              </select>
            </label>
            {activeFilters > 0 && (
              <button
                type="button"
                className="col-span-2 min-h-9 justify-self-start rounded text-xs font-bold text-sage-deep hover:underline"
                onClick={() => {
                  setMonth("");
                  setYear("");
                  setProfessional("");
                  setSessionQuery("");
                }}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
      <section
        aria-label="Registros multimídia"
        className={cn(
          "mx-auto min-w-0",
          view === "grid" ? "max-w-[1100px]" : "max-w-[720px]",
        )}
      >
        <TherapyFeed
          key={JSON.stringify([
            view,
            category,
            sessionId,
            month,
            year,
            professional,
          ])}
          records={filtered}
          view={view}
        />
      </section>
    </>
  );
}

export function GalleryPage({ initial = "all" }: { initial?: MediaFilter }) {
  const { patient, content } = useGuardian();
  const sessionId = useSearchParams().get("sessionId") ?? "";
  return (
    <>
      <header className="relative isolate mx-auto mb-4 grid max-w-[720px] items-center gap-3 overflow-hidden rounded-[1.45rem] border border-sage/65 bg-sage-soft px-4 py-4 sm:mb-5 sm:px-6 sm:py-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-29 -right-12 -z-10 size-58 rounded-full border border-sage/60 ring-[20px] ring-sage/15 outline-1 outline-offset-[39px] outline-sage/40"
        />
        <div className="min-w-0">
          <div className="mb-2 hidden size-9 place-items-center rounded-lg bg-surface text-sage-deep sm:grid">
            <Images aria-hidden className="size-5" />
          </div>
          <h1 className="font-heading text-[clamp(2.05rem,5.5vw,3.15rem)] leading-none font-medium tracking-tight text-navy max-[360px]:text-[1.6rem]">
            Galeria de momentos
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-sage-deep max-[360px]:text-xs">
            Cada imagem conta uma parte dessa jornada.
          </p>
        </div>
        {patient && (
          <PatientSelector
            onSelect={() => {
              if (sessionId) setSessionQuery("");
            }}
          />
        )}
      </header>
      {patient ? (
        <GalleryContent
          key={patient.id}
          initial={initial}
          records={content.sessions}
          sessionId={sessionId}
        />
      ) : (
        <div className="mx-auto max-w-[720px]">
          <EmptyNotice
            icon={Images}
            title="Nenhum paciente vinculado"
            description="As mídias aparecerão quando a clínica vincular um paciente à sua conta."
          />
        </div>
      )}
    </>
  );
}
