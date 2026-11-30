import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Image as ImageIcon,
  Video,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { displayDate } from "@/features/patients/lib/patient-utils";
import { professionals } from "@/mocks/professionals";
import type { TherapySession } from "@/types/guardian";
import { guardianPath, longDate } from "../lib/guardian-content";
import { EmptyNotice, EvolutionLabel, SectionHeading } from "./guardian-ui";

export function NoSessions() {
  return (
    <EmptyNotice
      icon={ClipboardList}
      title="As próximas conquistas aparecerão aqui."
      description="Os atendimentos ficam disponíveis neste espaço assim que a equipe compartilhar os registros."
    />
  );
}

export function LatestSession({
  session,
  photoCount,
  videoCount,
}: {
  session?: TherapySession;
  photoCount: number;
  videoCount: number;
}) {
  return (
    <section aria-labelledby="ultima-sessao" className="flex w-full flex-col">
      <SectionHeading id="ultima-sessao" title="Última sessão" />
      {session ? (
        <article className="flex flex-1 flex-col rounded-[1.4rem] border border-sand bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <time
              dateTime={session.date}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground sm:text-sm"
            >
              <CalendarDays
                aria-hidden
                className="size-4 text-sage-deep"
                strokeWidth={1.7}
              />
              {longDate(session.date)}
            </time>
            <EvolutionLabel evolution={session.evolution} />
          </div>
          <h3 className="mt-2.5 font-heading text-xl leading-tight font-medium tracking-tight text-navy sm:text-2xl">
            {session.title}
          </h3>
          <p className="mt-1 text-xs font-semibold text-muted-foreground sm:text-sm">
            {professionals[session.professionalId]?.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {session.observation}
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ImageIcon
                  aria-hidden
                  className="size-4 text-sage-deep"
                  strokeWidth={1.75}
                />{" "}
                {photoCount} {photoCount === 1 ? "foto" : "fotos"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video
                  aria-hidden
                  className="size-4 text-sage-deep"
                  strokeWidth={1.75}
                />{" "}
                {videoCount} {videoCount === 1 ? "vídeo" : "vídeos"}
              </span>
            </div>
            <Link
              href={`${guardianPath}/sessoes/${session.id}`}
              className={buttonVariants({
                size: "lg",
                className: "rounded-full",
              })}
            >
              Ver sessão completa{" "}
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          </div>
        </article>
      ) : (
        <NoSessions />
      )}
    </section>
  );
}

export function SessionTimeline({
  sessions,
  featuredId,
}: {
  sessions: TherapySession[];
  featuredId?: string;
}) {
  if (!sessions.length) return <NoSessions />;

  return (
    <ol className="rounded-[1.4rem] border border-sand bg-surface px-4 sm:px-7">
      {sessions.map((session) => (
        <li
          key={session.id}
          className="group relative border-b border-sand/75 last:border-b-0"
        >
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-[3px] w-px bg-sage group-first:top-6 group-last:bottom-auto group-last:h-6"
          />
          <Link
            href={`${guardianPath}/sessoes/${session.id}`}
            className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 rounded-lg py-4 pl-4 transition-colors hover:bg-sage-soft/55 sm:grid-cols-[4rem_minmax(0,1fr)_auto_auto] sm:items-center sm:gap-4 sm:pl-5"
          >
            <span
              aria-hidden
              className="absolute top-[21px] left-0 size-2 rounded-full bg-sage-deep sm:top-1/2 sm:-translate-y-1/2"
            />
            <time
              dateTime={session.date}
              className="mt-0.5 text-xs font-bold whitespace-nowrap text-sage-deep sm:mt-0 sm:text-sm"
            >
              {displayDate(session.date).slice(0, 5)}
            </time>
            <div className="min-w-0">
              <p className="text-sm leading-snug font-bold text-navy sm:text-base">
                {session.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {professionals[session.professionalId]?.name}
              </p>
              {session.id !== featuredId && (
                <p className="mt-1 hidden text-sm leading-relaxed text-muted-foreground md:block">
                  {session.observation}
                </p>
              )}
              <div className="mt-2 sm:hidden">
                <EvolutionLabel evolution={session.evolution} />
              </div>
            </div>
            <div className="hidden sm:block">
              <EvolutionLabel evolution={session.evolution} />
            </div>
            <ArrowRight
              aria-hidden
              className="mt-0.5 size-4 text-sage-deep"
              strokeWidth={1.75}
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}
