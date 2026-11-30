"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownUp,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  Images,
  Search,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { normalizeSearch } from "@/components/layout/admin/search-text";
import { professionals } from "@/mocks/professionals";
import type { PublishedSession } from "@/types/guardian";
import { useGuardian } from "../../hooks/use-guardian";
import {
  longDate,
  mediaLabel,
  sessionExcerpt,
  sessionHref,
} from "../../lib/guardian-content";
import { EmptyNotice, EvolutionLabel } from "../guardian-ui";
import { PatientSelector } from "../patient-selector";
import { filterField, monthLabel, PeriodFields } from "../period-fields";

const monthControl =
  "grid size-10 shrink-0 place-items-center rounded-full border border-sand bg-surface text-navy transition-colors hover:bg-sage-soft disabled:opacity-40 disabled:hover:bg-surface";

function SessionListItem({ record }: { record: PublishedSession }) {
  const { session, media, reports } = record;
  return (
    <li className="grid grid-cols-[2.65rem_minmax(0,1fr)] gap-2.5 sm:grid-cols-[4.25rem_minmax(0,1fr)] sm:gap-5">
      <time
        dateTime={session.date}
        aria-label={longDate(session.date)}
        className="relative z-10 grid h-fit justify-items-center self-start rounded-xl border border-sand/90 bg-offwhite py-2 text-navy sm:rounded-2xl sm:py-3"
      >
        <span
          aria-hidden
          className="font-heading text-2xl leading-none tabular-nums sm:text-4xl"
        >
          {session.date.slice(8, 10)}
        </span>
        <span
          aria-hidden
          className="mt-1 text-[0.62rem] font-bold tracking-wide text-sage-deep"
        >
          {monthLabel(session.date.slice(0, 7)).slice(0, 3).toUpperCase()}
        </span>
      </time>
      <article
        className="min-w-0 rounded-2xl border border-sand/90 bg-surface p-3.5 sm:p-5"
        aria-label={session.title}
      >
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5">
          <div className="min-w-0">
            <h3 className="font-heading text-[1.28rem] leading-tight tracking-tight text-navy sm:text-2xl">
              {session.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed font-semibold text-muted-foreground">
              {professionals[session.professionalId]?.name ?? "Equipe Volare"}
              {session.durationMinutes && ` · ${session.durationMinutes} min`}
            </p>
          </div>
          {session.evolution && (
            <EvolutionLabel evolution={session.evolution} />
          )}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {sessionExcerpt(session)}
        </p>
        <footer className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 border-t border-sand/75 pt-2">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Images
                aria-hidden
                className="size-3.5 shrink-0 text-sage-deep"
              />
              {mediaLabel(media) || "Sem mídias"}
            </span>
            {reports.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <FileText
                  aria-hidden
                  className="size-3.5 shrink-0 text-sage-deep"
                />{" "}
                {reports.length === 1
                  ? "Relatório relacionado"
                  : `${reports.length} relatórios relacionados`}
              </span>
            )}
          </div>
          <Link
            href={sessionHref(session.id)}
            aria-label={`Ver detalhes de ${session.title}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded text-sm font-bold text-sage-deep hover:underline"
          >
            Ver detalhes <ChevronRight aria-hidden className="size-4" />
          </Link>
        </footer>
      </article>
    </li>
  );
}

function Timeline({ records }: { records: PublishedSession[] }) {
  const groups = new Map<string, PublishedSession[]>();
  for (const record of records) {
    const key = record.session.date.slice(0, 7);
    const group = groups.get(key);
    if (group) group.push(record);
    else groups.set(key, [record]);
  }
  return (
    <div className="space-y-7">
      {Array.from(groups, ([month, entries]) => (
        <section key={month} aria-labelledby={`mes-${month}`}>
          <h2
            id={`mes-${month}`}
            className="mb-3 flex items-center gap-3 font-heading text-2xl leading-tight text-navy after:h-px after:flex-1 after:bg-sand sm:text-3xl"
          >
            {monthLabel(month)}
          </h2>
          <ol className="relative space-y-3 before:absolute before:inset-y-0 before:left-[1.3rem] before:w-px before:bg-sand sm:space-y-4 sm:before:left-[2.1rem]">
            {entries.map((record) => (
              <SessionListItem key={record.session.id} record={record} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function SessionHistoryContent() {
  const { content } = useGuardian();
  const reduce = useReducedMotion();
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [professional, setProfessional] = useState("");
  const [query, setQuery] = useState("");
  const [oldestFirst, setOldestFirst] = useState(false);

  const years = [
    ...new Set(content.sessions.map(({ session }) => session.date.slice(0, 4))),
  ];
  const professionalIds = [
    ...new Set(content.sessions.map(({ session }) => session.professionalId)),
  ];
  const latestDate = content.sessions[0]?.session.date;
  const cursorYear = year || latestDate?.slice(0, 4);
  const cursorMonth = month || latestDate?.slice(5, 7);
  const canGoForward =
    !!latestDate &&
    !!cursorYear &&
    !!cursorMonth &&
    `${cursorYear}-${cursorMonth}` < latestDate.slice(0, 7);
  const search = normalizeSearch(query);
  const filtered = content.sessions.filter(
    ({ session }) =>
      (!month || session.date.slice(5, 7) === month) &&
      (!year || session.date.slice(0, 4) === year) &&
      (!professional || session.professionalId === professional) &&
      normalizeSearch(session.title).includes(search),
  );
  const results = oldestFirst ? [...filtered].reverse() : filtered;
  const hasFilters = !!(month || year || professional || query);

  function stepMonth(step: number) {
    if (!cursorYear || !cursorMonth) return;
    const date = new Date(`${cursorYear}-${cursorMonth}-01T00:00:00Z`);
    date.setUTCMonth(date.getUTCMonth() + step);
    const [newYear, newMonth] = date.toISOString().split("-");
    setMonth(newMonth);
    setYear(newYear);
  }

  return (
    <>
      <section
        aria-label="Filtros do histórico"
        className="mb-6 grid gap-3 rounded-2xl border border-sand bg-sand-soft/65 p-3.5 sm:p-5 lg:grid-cols-[1fr_1.2fr] lg:gap-5"
      >
        <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)_minmax(0,0.78fr)_auto] items-end gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Mês anterior"
            disabled={
              !latestDate || (cursorYear === "0001" && cursorMonth === "01")
            }
            className={monthControl}
            onClick={() => stepMonth(-1)}
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <PeriodFields
            years={years}
            month={month}
            year={year}
            onMonth={setMonth}
            onYear={setYear}
          />
          <button
            type="button"
            aria-label="Próximo mês"
            disabled={!canGoForward}
            className={monthControl}
            onClick={() => stepMonth(1)}
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
        <div className="grid min-w-0 gap-2.5 sm:grid-cols-2">
          <label className="block min-w-0 space-y-1 text-xs font-bold text-navy">
            <span>Pesquisar por título</span>
            <span className="relative block">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-sage-deep"
              />
              <input
                type="search"
                className={`${filterField} pl-9`}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Título da sessão"
              />
            </span>
          </label>
          <label className="block min-w-0 space-y-1 text-xs font-bold text-navy">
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
        </div>
      </section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <p
          aria-live="polite"
          className="text-xs font-semibold text-muted-foreground"
        >
          {results.length}{" "}
          {results.length === 1 ? "atendimento" : "atendimentos"}{" "}
          {hasFilters ? "no filtro" : "disponíveis"}
        </p>
        <div className="flex flex-wrap items-center gap-x-3">
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setMonth("");
                setYear("");
                setProfessional("");
                setQuery("");
              }}
              className="min-h-10 rounded text-xs font-bold text-sage-deep hover:underline"
            >
              Limpar filtros
            </button>
          )}
          <button
            type="button"
            onClick={() => setOldestFirst(!oldestFirst)}
            aria-label={
              oldestFirst
                ? "Ordenar por mais recentes"
                : "Ordenar por mais antigos"
            }
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-sand bg-surface px-3 text-xs font-bold text-navy hover:bg-sage-soft"
          >
            <ArrowDownUp aria-hidden className="size-3.5" />{" "}
            {oldestFirst ? "Mais antigos primeiro" : "Mais recentes primeiro"}
          </button>
        </div>
      </div>
      <motion.div
        key={`${month}-${year}-${oldestFirst}`}
        initial={reduce ? false : { opacity: 0.75, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.2 }}
      >
        {results.length ? (
          <Timeline records={results} />
        ) : (
          <EmptyNotice
            icon={CalendarDays}
            title="Nenhum atendimento encontrado"
            description="Altere o período ou os filtros para consultar outros atendimentos."
          />
        )}
      </motion.div>
    </>
  );
}

export function SessionHistory() {
  const { patient } = useGuardian();
  return (
    <div className="mx-auto max-w-[950px]">
      <header className="mb-5 items-end justify-between gap-4 border-b border-sand pb-4 sm:mb-6 sm:flex sm:pb-5">
        <div className="min-w-0">
          <span className="mb-2 hidden size-9 place-items-center rounded-xl bg-sand-soft text-navy sm:grid">
            <CalendarDays aria-hidden className="size-5" />
          </span>
          <h1 className="font-heading text-[clamp(2.05rem,5.1vw,3.45rem)] leading-[1.03] font-medium tracking-tight text-navy">
            Histórico de sessões
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Consulte os atendimentos e acompanhe as observações registradas pela
            equipe terapêutica.
          </p>
        </div>
        {patient && (
          <div className="mt-3 min-w-0 shrink-0 sm:mt-0">
            <PatientSelector />
          </div>
        )}
      </header>
      {patient ? (
        <SessionHistoryContent key={patient.id} />
      ) : (
        <EmptyNotice
          icon={CalendarDays}
          title="Nenhum paciente vinculado"
          description="O histórico ficará disponível assim que a clínica vincular um paciente à sua conta."
        />
      )}
    </div>
  );
}
