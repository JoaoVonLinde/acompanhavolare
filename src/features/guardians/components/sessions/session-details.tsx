"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  Images,
  Play,
  Stethoscope,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { professionals } from "@/mocks/professionals";
import type { PublishedSession, TherapySession } from "@/types/guardian";
import { useGuardian } from "../../hooks/use-guardian";
import {
  galleryHref,
  guardianPath,
  longDate,
  mediaLabel,
  sessionHref,
} from "../../lib/guardian-content";
import { ActionLink, EmptyNotice, EvolutionLabel } from "../guardian-ui";
import { MediaPreview } from "../media-preview";

const sectionTitle = "font-heading text-xl leading-tight text-navy sm:text-2xl";
const panel = "min-w-0 rounded-2xl border border-sand bg-surface p-4 sm:p-6";
const historyHref = `${guardianPath}/sessoes`;

function SessionObservations({ record }: { record: PublishedSession }) {
  const { session, reports } = record;
  const activities =
    session.activities ??
    reports.map(({ activities }) => activities).filter(Boolean);
  return (
    <article
      className={`${panel} divide-y divide-sand/80 px-5 py-0 sm:px-8 sm:py-0`}
      aria-label="Registro do atendimento"
    >
      {session.summary && (
        <section className="space-y-2 py-5 sm:py-6">
          <h2 className={sectionTitle}>Resumo do atendimento</h2>
          <p className="text-sm leading-[1.8] text-muted-foreground sm:text-base">
            {session.summary}
          </p>
        </section>
      )}
      {activities.length > 0 && (
        <section className="space-y-2 py-5 sm:py-6">
          <h2 className={sectionTitle}>Atividades realizadas</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-[1.8] text-muted-foreground marker:text-sage-deep sm:text-base">
            {activities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      {session.evolution && (
        <section className="space-y-2.5 py-5 sm:py-6">
          <h2 className={sectionTitle}>Evolução observada</h2>
          <EvolutionLabel evolution={session.evolution} />
          {session.evolutionNotes && (
            <p className="text-sm leading-[1.8] text-muted-foreground sm:text-base">
              {session.evolutionNotes}
            </p>
          )}
        </section>
      )}
      <section className="space-y-2 py-5 sm:py-6">
        <h2 className={sectionTitle}>Observações terapêuticas</h2>
        <p className="text-sm leading-[1.8] whitespace-pre-line text-muted-foreground sm:text-base">
          {session.observation}
        </p>
      </section>
    </article>
  );
}

function SessionMediaPreview({ record }: { record: PublishedSession }) {
  const { media, session, reports } = record;
  return (
    <aside className="min-w-0 space-y-4">
      <section
        aria-labelledby="registros-do-atendimento"
        className={`${panel} border-sage/70 bg-[linear-gradient(145deg,var(--surface),var(--sage-soft))]`}
      >
        <h2
          id="registros-do-atendimento"
          className={`flex items-center gap-2 ${sectionTitle}`}
        >
          <Images aria-hidden className="size-5 shrink-0 text-sage-deep" />{" "}
          Registros deste atendimento
        </h2>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">
          {mediaLabel(media) ||
            "Nenhuma mídia disponibilizada para este atendimento."}
        </p>
        {media.length > 0 && (
          <>
            <ul
              aria-label="Prévia das mídias"
              className="mt-3 grid grid-cols-3 gap-1.5"
            >
              {media.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="relative aspect-square overflow-hidden rounded-lg bg-sand"
                  aria-label={item.title}
                >
                  <MediaPreview
                    media={item}
                    sizes="(min-width: 1024px) 112px, 28vw"
                  />
                  {item.type === "video" && (
                    <span className="absolute right-1 bottom-1 grid size-6 place-items-center rounded-full bg-navy-deep/85 text-white">
                      <Play aria-hidden className="size-3 fill-current" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <ActionLink href={galleryHref(session.id)}>
                Visualizar todas as mídias
              </ActionLink>
            </div>
          </>
        )}
      </section>
      {reports.length > 0 && (
        <section aria-labelledby="relatorios-do-atendimento" className={panel}>
          <h2
            id="relatorios-do-atendimento"
            className={`flex items-center gap-2 ${sectionTitle}`}
          >
            <FileText aria-hidden className="size-5 shrink-0 text-sage-deep" />{" "}
            Relatórios relacionados
          </h2>
          <ul className="mt-2 divide-y divide-sand/80">
            {reports.map((report) => (
              <li key={report.id}>
                <ActionLink href={`${guardianPath}/relatorios/${report.id}`}>
                  {report.title}
                </ActionLink>
              </li>
            ))}
          </ul>
        </section>
      )}
    </aside>
  );
}

function SessionNavigation({
  older,
  newer,
}: {
  older?: TherapySession;
  newer?: TherapySession;
}) {
  return (
    <nav
      aria-label="Navegação entre atendimentos"
      className="mt-5 grid gap-3 sm:grid-cols-2"
    >
      {[
        { session: older, label: "Atendimento anterior", Icon: ArrowLeft },
        { session: newer, label: "Próximo atendimento", Icon: ArrowRight },
      ].map(
        ({ session, label, Icon }) =>
          session && (
            <Link
              key={session.id}
              href={sessionHref(session.id)}
              className="flex min-w-0 items-center gap-2.5 rounded-2xl border border-sand bg-surface px-4 py-3 hover:border-sage hover:bg-sage-soft"
            >
              <Icon aria-hidden className="size-4 shrink-0 text-sage-deep" />
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-muted-foreground">
                  {label}
                </span>
                <span className="mt-0.5 block text-sm font-bold text-navy">
                  {session.title}
                </span>
              </span>
            </Link>
          ),
      )}
    </nav>
  );
}

export function SessionDetails({ id }: { id: string }) {
  const { patient, content } = useGuardian();
  const reduce = useReducedMotion();
  const index = content.sessions.findIndex(({ session }) => session.id === id);
  const record = content.sessions[index];
  const session = record?.session;

  return (
    <div className="mx-auto max-w-[1040px]">
      <Link
        href={historyHref}
        className="mb-3 inline-flex min-h-10 items-center gap-2 rounded text-sm font-bold text-sage-deep hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" /> Voltar ao histórico
      </Link>
      {record && session ? (
        <motion.div
          key={session.id}
          initial={reduce ? false : { x: 5, opacity: 0.8 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.22 }}
        >
          <header className="mb-5 rounded-[1.4rem] border border-sand bg-surface p-5 sm:mb-6 sm:px-8 sm:py-7">
            <p className="text-sm font-bold text-sage-deep">
              {patient?.fullName}
            </p>
            <h1 className="mt-2 font-heading text-[clamp(2rem,5vw,3.4rem)] leading-tight font-medium tracking-tight text-navy">
              {session.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays aria-hidden className="size-4 text-sage-deep" />
                <time dateTime={session.date}>{longDate(session.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Stethoscope aria-hidden className="size-4 text-sage-deep" />
                {professionals[session.professionalId]?.name ?? "Equipe Volare"}
              </span>
              {session.durationMinutes && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 aria-hidden className="size-4 text-sage-deep" />
                  {session.durationMinutes} min
                </span>
              )}
            </div>
          </header>
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-5">
            <SessionObservations record={record} />
            <SessionMediaPreview record={record} />
          </div>
          <SessionNavigation
            older={content.sessions[index + 1]?.session}
            newer={content.sessions[index - 1]?.session}
          />
        </motion.div>
      ) : (
        <>
          <h1 className="mb-4 font-heading text-editorial text-navy">
            Atendimento terapêutico
          </h1>
          <EmptyNotice
            icon={CalendarDays}
            title="Este atendimento está indisponível"
            description="Consulte os atendimentos compartilhados para o paciente selecionado."
          />
        </>
      )}
    </div>
  );
}
