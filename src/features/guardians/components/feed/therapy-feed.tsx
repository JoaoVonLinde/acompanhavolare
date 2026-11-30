"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Film,
  Grid2X2,
  Images,
  LayoutList,
  LockKeyhole,
  SlidersHorizontal,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { professionals } from "@/mocks/professionals";
import type { TherapyPublication, TherapyReport } from "@/types/guardian";
import { useGuardian } from "../../hooks/use-guardian";
import {
  guardianPath,
  longDate,
  publicationDate,
} from "../../lib/guardian-content";
import { EmptyNotice, PageHeading } from "../guardian-ui";
import { PatientSelector } from "../patient-selector";
import { PatientSummary } from "../patient-summary";
import {
  FeedPublication,
  ReportPublication,
  SessionAlbum,
  type SessionPublication,
} from "./feed-publication";
import { MediaThumbnail, pauseTherapyVideo } from "./media-items";
import type { MediaSelection } from "./media-lightbox";

const MediaLightbox = dynamic(() => import("./media-lightbox"));
const galleryPath = `${guardianPath}/galeria`;
const sessionsPath = `${guardianPath}/sessoes`;
const publicationBatch = 4;
const gridBatch = 24;

const categories = [
  ["all", "Tudo"],
  ["photo", "Fotografias"],
  ["video", "Vídeos"],
  ["report", "Relatórios"],
] as const;

const views = [
  ["feed", "Feed", LayoutList],
  ["grid", "Galeria", Grid2X2],
  ["album", "Álbuns", CalendarDays],
] as const;

type Category = (typeof categories)[number][0];
type View = (typeof views)[number][0];
type Page = "home" | "sessions" | "gallery";

const filterField =
  "mt-1.5 block min-h-10 w-full min-w-0 rounded-lg border border-sand bg-surface px-2.5 text-sm text-navy";

function FeedHeading({ page, category }: { page: Page; category: Category }) {
  const { patient } = useGuardian();
  const collection =
    page === "gallery" && (category === "photo" || category === "video");
  const title =
    page === "home"
      ? "Diário terapêutico"
      : page === "sessions"
        ? "Histórico de sessões"
        : collection
          ? category === "photo"
            ? "Fotografias"
            : "Vídeos"
          : "Galeria terapêutica";
  const description =
    page === "home"
      ? "Acompanhe os atendimentos e os registros compartilhados pela equipe Volare."
      : page === "sessions"
        ? "Consulte os atendimentos em ordem cronológica."
        : "Explore as mídias e os registros liberados pela clínica.";

  return (
    <header className="relative mb-5 grid items-end gap-4 rounded-[1.5rem] border border-sand/80 bg-[linear-gradient(115deg,#fff_15%,#eaf1e9_100%)] p-5 sm:mb-6 sm:p-7 lg:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        {collection ? (
          <Link
            href={galleryPath}
            className="mb-2 inline-flex min-h-9 items-center gap-2 rounded text-xs font-bold text-sage-deep hover:underline"
          >
            <ArrowLeft aria-hidden className="size-4" /> Galeria terapêutica
          </Link>
        ) : (
          <p className="mb-2.5 flex items-center gap-1.5 text-[0.7rem] font-bold text-sage-deep">
            <LockKeyhole aria-hidden className="size-3.5" /> Acompanhamento
            privado
          </p>
        )}
        <h1 className="font-heading text-[clamp(2.05rem,5.4vw,3.3rem)] leading-[1.05] font-medium tracking-tight text-navy">
          {title}
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      {patient && (
        <div className="min-w-0 lg:self-center">
          <PatientSelector />
        </div>
      )}
    </header>
  );
}

function FeedSidebar({ reports }: { reports: TherapyReport[] }) {
  const { patient } = useGuardian();
  if (!patient) return null;

  return (
    <aside
      className="hidden space-y-4 lg:block"
      aria-label="Informações do acompanhamento"
    >
      <PatientSummary patient={patient} />
      {reports.length > 0 && (
        <section className="rounded-[1.4rem] border border-sand bg-surface px-5 pt-4 pb-2">
          <h2 className="flex items-center gap-2 font-heading text-xl text-navy">
            <FileText aria-hidden className="size-4 text-sage-deep" /> Últimos
            relatórios
          </h2>
          <ul className="mt-2 divide-y divide-sand/70">
            {reports.slice(0, 3).map((report) => (
              <li key={report.id}>
                <Link
                  href={`${guardianPath}/relatorios/${report.id}`}
                  className="flex items-start justify-between gap-2 rounded py-3 text-sm font-bold text-navy hover:text-sage-deep"
                >
                  <span className="min-w-0">
                    {report.title}
                    <time
                      className="mt-0.5 block text-xs font-medium text-muted-foreground"
                      dateTime={report.createdAt}
                    >
                      {longDate(report.createdAt)}
                    </time>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-sage-deep"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav
        aria-label="Acesso às coleções"
        className="flex flex-wrap gap-x-4 px-1"
      >
        {(
          [
            ["fotos", Images, "Fotografias"],
            ["videos", Film, "Vídeos"],
          ] as const
        ).map(([href, Icon, label]) => (
          <Link
            key={href}
            href={`${galleryPath}/${href}`}
            className="flex min-h-10 items-center gap-1.5 rounded text-xs font-bold text-sage-deep hover:underline"
          >
            <Icon aria-hidden className="size-4" /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

function FeedView({ page, initial }: { page: Page; initial: Category }) {
  const { content } = useGuardian();
  const [category, setCategory] = useState<Category>(initial);
  const [view, setView] = useState<View>("feed");
  const [professional, setProfessional] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [from, setFrom] = useState("");
  const [until, setUntil] = useState("");
  const [limit, setLimit] = useState(publicationBatch);
  const [gridLimit, setGridLimit] = useState(gridBatch);
  const reduced = useReducedMotion();
  const { showMedia, viewer } = useMediaViewer();

  const activeFilters = [professional, sessionId, from, until].filter(
    Boolean,
  ).length;
  const professionalIds = Array.from(
    new Set([
      ...content.sessions.map((session) => session.professionalId),
      ...content.reports.map((report) => report.professionalId),
    ]),
  );
  const inPeriod = (date: string) =>
    (!from || date.slice(0, 10) >= from) &&
    (!until || date.slice(0, 10) <= until);
  const byProfessional = (id: string) => !professional || id === professional;
  const filtered: TherapyPublication[] = content.publications.flatMap(
    (publication): TherapyPublication[] => {
      if (publication.kind === "report") {
        return page !== "sessions" &&
          !sessionId &&
          byProfessional(publication.report.professionalId) &&
          inPeriod(publicationDate(publication))
          ? [publication]
          : [];
      }
      if (
        (sessionId && publication.session.id !== sessionId) ||
        !byProfessional(publication.session.professionalId) ||
        !inPeriod(publicationDate(publication))
      )
        return [];
      if (category !== "photo" && category !== "video") return [publication];
      const media = publication.media.filter((item) => item.type === category);
      return media.length ? [{ ...publication, media, reports: [] }] : [];
    },
  );
  const reportResults = content.reports.filter(
    (report) =>
      byProfessional(report.professionalId) &&
      inPeriod(report.createdAt) &&
      (!sessionId || report.sessionId === sessionId) &&
      (page !== "sessions" || report.sessionId),
  );
  const sessionResults = filtered.filter(
    (publication) => publication.kind === "session",
  );
  const results =
    view === "album" || category === "photo" || category === "video"
      ? sessionResults
      : filtered;
  const gallery = sessionResults.flatMap((publication) =>
    publication.media.map((media, index) => ({ media, index, publication })),
  );
  const gridMode = view === "grid" && category !== "report";
  const total =
    category === "report"
      ? reportResults.length
      : gridMode
        ? gallery.length
        : results.length;
  const shown = gridMode ? gridLimit : limit;

  function resetPagination() {
    setLimit(publicationBatch);
    setGridLimit(gridBatch);
  }

  function changeCategory(next: Category) {
    setCategory(next);
    resetPagination();
  }

  return (
    <>
      <div className="mb-4 rounded-2xl border border-sand bg-surface p-2.5 sm:p-3">
        <div
          className="flex flex-wrap items-center gap-0.5"
          aria-label="Tipo de publicação"
          role="group"
        >
          {categories.map(([value, label]) => (
            <button
              type="button"
              key={value}
              aria-pressed={category === value}
              onClick={() => changeCategory(value)}
              className={cn(
                "min-h-10 rounded-full px-2.5 text-xs font-bold motion-safe:transition-colors motion-safe:duration-150 active:scale-[0.98] sm:px-4 sm:text-sm",
                category === value
                  ? "bg-navy text-white"
                  : "text-navy hover:bg-sage-soft",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <Collapsible className="mt-2 border-t border-sand/70 pt-1.5">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            {category !== "report" && (
              <div
                role="group"
                aria-label="Modo de visualização"
                className="flex flex-wrap gap-0.5"
              >
                {views.map(([value, label, Icon]) => (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={view === value}
                    onClick={() => {
                      setView(value);
                      resetPagination();
                    }}
                    className={cn(
                      "flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-bold sm:gap-1.5",
                      view === value
                        ? "bg-sage-soft text-sage-deep"
                        : "text-muted-foreground hover:text-navy",
                    )}
                  >
                    <Icon aria-hidden className="size-3.5" /> {label}
                  </button>
                ))}
              </div>
            )}
            <CollapsibleTrigger className="ml-auto flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-bold text-navy hover:bg-sage-soft">
              <SlidersHorizontal aria-hidden className="size-3.5" /> Filtros
              {activeFilters > 0 && (
                <span className="rounded-full bg-sage-soft px-1.5 text-sage-deep">
                  {activeFilters}
                </span>
              )}
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent>
            <div className="mt-2 grid w-full grid-cols-2 gap-3 rounded-xl bg-offwhite p-2.5 sm:p-3">
              <label className="min-w-0 text-xs font-bold text-navy">
                Data inicial
                <input
                  aria-label="Data inicial"
                  type="date"
                  max={until || undefined}
                  value={from}
                  onChange={(event) => {
                    setFrom(event.target.value);
                    resetPagination();
                  }}
                  className={filterField}
                />
              </label>
              <label className="min-w-0 text-xs font-bold text-navy">
                Data final
                <input
                  aria-label="Data final"
                  type="date"
                  min={from || undefined}
                  value={until}
                  onChange={(event) => {
                    setUntil(event.target.value);
                    resetPagination();
                  }}
                  className={filterField}
                />
              </label>
              <label className="col-span-2 min-w-0 text-xs font-bold text-navy sm:col-span-1">
                Fisioterapeuta
                <select
                  value={professional}
                  onChange={(event) => {
                    setProfessional(event.target.value);
                    resetPagination();
                  }}
                  className={filterField}
                >
                  <option value="">Todos os profissionais</option>
                  {professionalIds.map((id) => (
                    <option key={id} value={id}>
                      {professionals[id]?.name ?? "Equipe Volare"}
                    </option>
                  ))}
                </select>
              </label>
              <label className="col-span-2 min-w-0 text-xs font-bold text-navy sm:col-span-1">
                Sessão terapêutica
                <select
                  value={sessionId}
                  onChange={(event) => {
                    setSessionId(event.target.value);
                    resetPagination();
                  }}
                  className={filterField}
                >
                  <option value="">Todas as sessões</option>
                  {content.sessions.map((session) => (
                    <option key={session.id} value={session.id}>
                      {session.title} · {longDate(session.date)}
                    </option>
                  ))}
                </select>
              </label>
              {activeFilters > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setProfessional("");
                    setSessionId("");
                    setFrom("");
                    setUntil("");
                    resetPagination();
                  }}
                  className="col-span-2 min-h-9 justify-self-start rounded text-xs font-bold text-sage-deep hover:underline"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <motion.div
        key={`${category}-${view}-${professional}-${sessionId}-${from}-${until}`}
        initial={reduced ? false : { opacity: 0.85, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.18 }}
        className="space-y-4"
      >
        {total === 0 ? (
          <EmptyNotice
            icon={Images}
            title="Nenhum registro encontrado"
            description="Confira os filtros ou selecione outro paciente para consultar os registros compartilhados."
          />
        ) : category === "report" ? (
          reportResults
            .slice(0, limit)
            .map((report) => (
              <ReportPublication key={report.id} report={report} standalone />
            ))
        ) : gridMode ? (
          <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-2xl border border-sand bg-sand sm:gap-1.5">
            {gallery
              .slice(0, gridLimit)
              .map(({ media, publication, index }) => (
                <MediaThumbnail
                  key={media.id}
                  media={media}
                  className="aspect-square"
                  open={() => showMedia(publication, index)}
                />
              ))}
          </div>
        ) : (
          results.slice(0, limit).map((publication) => {
            if (publication.kind === "report")
              return (
                <ReportPublication
                  key={publication.report.id}
                  report={publication.report}
                  standalone
                />
              );
            const open = (index: number) => showMedia(publication, index);
            return view === "album" ? (
              <SessionAlbum
                key={publication.session.id}
                publication={publication}
                open={open}
              />
            ) : (
              <FeedPublication
                key={publication.session.id}
                publication={publication}
                open={open}
              />
            );
          })
        )}
        {shown < total && (
          <motion.div
            layout={reduced ? false : "position"}
            transition={{ duration: 0.2 }}
            className="flex justify-center pt-1"
          >
            <button
              type="button"
              onClick={() =>
                gridMode
                  ? setGridLimit(gridLimit + gridBatch)
                  : setLimit(limit + publicationBatch)
              }
              className="min-h-11 rounded-full border border-sand bg-surface px-5 text-sm font-bold text-navy hover:border-sage hover:bg-sage-soft"
            >
              {gridMode ? "Carregar mais mídias" : "Carregar mais registros"}
            </button>
          </motion.div>
        )}
      </motion.div>
      {viewer}
    </>
  );
}

function useMediaViewer() {
  const [selection, setSelection] = useState<MediaSelection>();
  const [open, setOpen] = useState(false);

  function showMedia(publication: SessionPublication, index: number) {
    if (!publication.media[index]) return;
    pauseTherapyVideo();
    const active =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const trigger = active?.closest("[data-slot=dropdown-menu-content]")
      ? document.querySelector<HTMLElement>(
          `[aria-controls="${active.closest("[data-slot=dropdown-menu-content]")?.id}"]`,
        )
      : active;
    setSelection({
      media: publication.media,
      session: publication.session,
      index,
      trigger,
    });
    setOpen(true);
  }

  return {
    showMedia,
    viewer: selection && (
      <MediaLightbox
        selection={selection}
        open={open}
        close={() => {
          pauseTherapyVideo();
          setOpen(false);
        }}
        exited={() => {
          selection.trigger?.focus({ preventScroll: true });
          setSelection(undefined);
        }}
      />
    ),
  };
}

export function TherapyFeed({
  page,
  initial = "all",
}: {
  page: Page;
  initial?: Category;
}) {
  const { patient, content } = useGuardian();
  const reduced = useReducedMotion();
  return (
    <div className="mx-auto max-w-[1096px]">
      <FeedHeading page={page} category={initial} />
      {patient ? (
        <motion.div
          key={patient.id}
          initial={reduced ? false : { opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="grid items-start gap-5 lg:grid-cols-[minmax(0,720px)_minmax(270px,1fr)] lg:gap-7"
        >
          <section aria-label="Publicações terapêuticas" className="min-w-0">
            <FeedView page={page} initial={initial} />
          </section>
          <FeedSidebar reports={content.reports} />
        </motion.div>
      ) : (
        <EmptyNotice
          icon={FileText}
          title="Nenhum paciente vinculado"
          description="Os registros ficarão disponíveis quando a clínica vincular um paciente à sua conta."
        />
      )}
    </div>
  );
}

function SessionDetail({ publication }: { publication: SessionPublication }) {
  const { showMedia, viewer } = useMediaViewer();
  return (
    <>
      <FeedPublication
        publication={publication}
        open={(index) => showMedia(publication, index)}
        detail
      />
      {viewer}
    </>
  );
}

export function TherapySessionPage({ id }: { id: string }) {
  const { patient, content } = useGuardian();
  const publication = content.publications.find(
    (publication) =>
      publication.kind === "session" && publication.session.id === id,
  );
  return (
    <div className="mx-auto max-w-[1096px]">
      <PageHeading
        title={
          publication?.kind === "session"
            ? publication.session.title
            : "Sessão terapêutica"
        }
        description={
          publication?.kind === "session"
            ? `${patient?.fullName} · ${longDate(publication.session.date)}`
            : undefined
        }
        back={{ href: sessionsPath, label: "Voltar às sessões" }}
      />
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,720px)_minmax(270px,1fr)] lg:gap-7">
        {publication?.kind === "session" ? (
          <SessionDetail
            key={publication.session.id}
            publication={publication}
          />
        ) : (
          <EmptyNotice
            icon={CalendarDays}
            title="Esta sessão está indisponível"
            description="Confira os atendimentos compartilhados para o paciente selecionado."
          />
        )}
        <FeedSidebar reports={content.reports} />
      </div>
    </div>
  );
}
