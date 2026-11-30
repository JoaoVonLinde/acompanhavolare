"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FileText,
  Grid2X2,
  Images,
  MoreHorizontal,
  PanelsTopLeft,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { professionals } from "@/mocks/professionals";
import type {
  TherapyMedia,
  TherapyPublication,
  TherapyReport,
} from "@/types/guardian";
import { guardianPath, initials, longDate } from "../../lib/guardian-content";
import { EvolutionLabel } from "../guardian-ui";
import { MediaCarousel, MediaMosaic, type OpenMedia } from "./media-carousel";
import { MediaPreview } from "./media-items";

export type SessionPublication = Extract<
  TherapyPublication,
  { kind: "session" }
>;
export const cardStyle =
  "min-w-0 overflow-hidden rounded-[1.4rem] border border-sand/90 bg-surface shadow-[0_2px_8px_#1a375506]";

function reportHref(report: TherapyReport) {
  return `${guardianPath}/relatorios/${report.id}`;
}

function sessionHref(publication: SessionPublication) {
  return `${guardianPath}/sessoes/${publication.session.id}`;
}

function mediaCounts(media: TherapyMedia[]) {
  const photos = media.filter(({ type }) => type === "photo").length;
  const videos = media.length - photos;
  return [
    photos > 0 && `${photos} ${photos === 1 ? "fotografia" : "fotografias"}`,
    videos > 0 && `${videos} ${videos === 1 ? "vídeo" : "vídeos"}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function ReportPublication({
  report,
  standalone,
}: {
  report: TherapyReport;
  standalone?: boolean;
}) {
  const Title = standalone ? "h2" : "h3";
  return (
    <article
      className={cn(
        standalone
          ? cardStyle + " p-5 sm:p-6"
          : "rounded-xl border border-sand/70 bg-offwhite p-3.5 sm:p-4",
        "flex items-start gap-3 sm:gap-4",
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage-soft text-sage-deep sm:size-11">
        <FileText aria-hidden className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-sage-deep">
          Relatório terapêutico
        </p>
        <Title
          className={cn(
            "mt-0.5 text-navy",
            standalone
              ? "font-heading text-2xl leading-tight"
              : "text-sm font-bold",
          )}
        >
          {report.title}
        </Title>
        <p className="mt-1 text-xs text-muted-foreground">
          {professionals[report.professionalId]?.name ?? "Equipe Volare"} ·{" "}
          <time dateTime={report.createdAt}>{longDate(report.createdAt)}</time>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {report.summary}
        </p>
        <Link
          href={reportHref(report)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-sage-deep hover:underline"
        >
          Ler relatório completo{" "}
          <ArrowUpRight aria-hidden className="size-4 shrink-0" />
        </Link>
      </div>
    </article>
  );
}

function PublicationCaption({
  name,
  text,
  expanded = false,
}: {
  name: string;
  text: string;
  expanded?: boolean;
}) {
  const [open, setOpen] = useState(expanded);
  const reduced = useReducedMotion();
  const [intro, ...rest] = text.split("\n\n");
  const longIntro = intro.length > 260;
  const cut = longIntro
    ? Math.max(1, intro.lastIndexOf(" ", 260))
    : intro.length;
  const continuation = [intro.slice(cut).trim(), ...rest].filter(Boolean);
  return (
    <div className="text-sm leading-[1.75] text-muted-foreground">
      <p>
        <strong className="mr-1.5 font-bold text-navy">{name}</strong>{" "}
        {open ? intro : intro.slice(0, cut)}
        {!open && longIntro && "…"}
      </p>
      <AnimatePresence initial={false}>
        {open && rest.length > 0 && (
          <motion.div
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.22 }}
            className="overflow-hidden"
          >
            {rest.map((paragraph, index) => (
              <p key={index} className="mt-2">
                {paragraph}
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {continuation.length > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded font-bold text-sage-deep hover:underline"
        >
          {open ? "Mostrar menos" : "Ler mais"}{" "}
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 motion-safe:transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      )}
    </div>
  );
}

export function FeedPublication({
  publication,
  open,
  detail,
}: {
  publication: SessionPublication;
  open: OpenMedia;
  detail?: boolean;
}) {
  const { session, media, reports } = publication;
  const [mosaic, setMosaic] = useState(false);
  const name = professionals[session.professionalId]?.name ?? "Equipe Volare";

  return (
    <article className={cardStyle} aria-label={session.title}>
      <header className="flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
        <Avatar size="lg" className="size-11" aria-hidden>
          <AvatarFallback className="bg-sage-soft font-heading text-base text-sage-deep">
            {initials(name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy">{name}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-1.5 text-xs text-muted-foreground">
            <span>Fisioterapeuta ·</span>{" "}
            <time dateTime={session.date}>{longDate(session.date)}</time>
          </p>
        </div>
        {(!detail || media.length > 0 || reports.length > 0) && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className="grid size-11 shrink-0 place-items-center rounded-full text-navy hover:bg-sage-soft"
              aria-label="Ações da publicação"
            >
              <MoreHorizontal aria-hidden className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-52">
              {!detail && (
                <DropdownMenuItem
                  render={<Link href={sessionHref(publication)} />}
                >
                  Consultar sessão completa
                </DropdownMenuItem>
              )}
              {media.length > 0 && (
                <DropdownMenuItem onClick={() => open(0)}>
                  Visualizar todas as mídias
                </DropdownMenuItem>
              )}
              {reports.map((report) => (
                <DropdownMenuItem
                  key={report.id}
                  render={<Link href={reportHref(report)} />}
                >
                  Ler relatório relacionado
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </header>
      {media.length > 0 && (
        <>
          {mosaic ? (
            <MediaMosaic media={media} open={open} />
          ) : (
            <MediaCarousel media={media} open={open} />
          )}
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 px-4 sm:px-5">
            <p className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Images aria-hidden className="size-4 text-sage-deep" />{" "}
              {mediaCounts(media)}
            </p>
            {media.length > 1 && (
              <button
                type="button"
                aria-pressed={mosaic}
                onClick={() => setMosaic(!mosaic)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded text-xs font-bold text-sage-deep hover:underline"
              >
                {mosaic ? (
                  <PanelsTopLeft aria-hidden className="size-4" />
                ) : (
                  <Grid2X2 aria-hidden className="size-4" />
                )}
                {mosaic ? "Ver carrossel" : "Ver mosaico"}
              </button>
            )}
          </div>
        </>
      )}
      <div className="space-y-3 px-4 py-3 sm:px-5 sm:pb-5">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <h2 className="font-heading text-[1.65rem] leading-tight font-medium tracking-tight text-navy sm:text-[1.85rem]">
            {session.title}
          </h2>
          <EvolutionLabel evolution={session.evolution} />
        </div>
        {session.summary && (
          <p className="text-sm leading-relaxed text-navy">{session.summary}</p>
        )}
        <PublicationCaption
          name={name}
          text={session.observation}
          expanded={detail}
        />
      </div>
      {(!detail || media.length > 0 || reports.length > 0) && (
        <footer>
          {reports.length > 0 && (
            <div className="space-y-3 px-4 pb-4 sm:px-5">
              {reports.map((report) => (
                <ReportPublication key={report.id} report={report} />
              ))}
            </div>
          )}
          {(!detail || media.length > 0) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5 border-t border-sand/80 px-4 py-1 sm:px-5">
              {!detail && (
                <Link
                  href={sessionHref(publication)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-navy hover:underline"
                >
                  Consultar sessão{" "}
                  <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              )}
            </div>
          )}
          {media.length > 0 && (
            <button
              type="button"
              onClick={() => open(0)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-sage-deep hover:underline"
            >
              <Images aria-hidden className="size-4" /> Visualizar todas as
              mídias
            </button>
          )}
        </footer>
      )}
    </article>
  );
}

export function SessionAlbum({
  publication,
  open,
}: {
  publication: SessionPublication;
  open: OpenMedia;
}) {
  const { session, media } = publication;

  return (
    <article
      className={cn(
        cardStyle,
        "grid grid-cols-[minmax(0,1fr)_minmax(5rem,27%)] items-stretch",
      )}
    >
      <div className="p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-sage-deep">
          <CalendarDays aria-hidden className="size-4 shrink-0" />{" "}
          <time dateTime={session.date}>{longDate(session.date)}</time>
        </p>
        <h2 className="mt-2 font-heading text-xl leading-tight text-navy sm:text-2xl">
          {session.title}
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {mediaCounts(media) || "Sessão sem mídias"}
        </p>
        {media.length > 0 ? (
          <button
            type="button"
            onClick={() => open(0)}
            className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-navy hover:underline"
          >
            Visualizar álbum completo{" "}
            <ArrowUpRight aria-hidden className="size-4 shrink-0" />
          </button>
        ) : (
          <Link
            href={sessionHref(publication)}
            className="mt-1 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-navy hover:underline"
          >
            Consultar sessão{" "}
            <ArrowUpRight aria-hidden className="size-4 shrink-0" />
          </Link>
        )}
      </div>
      <div className="relative grid min-h-24 place-items-center bg-sage-soft text-sage-deep">
        {media[0] ? (
          <MediaPreview media={media[0]} sizes="200px" />
        ) : (
          <ClipboardList aria-hidden className="size-6" />
        )}
      </div>
    </article>
  );
}
