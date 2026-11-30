"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Film,
  HeartHandshake,
  Images,
  UsersRound,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { professionals } from "@/mocks/professionals";
import type { Patient } from "@/types/patient";
import { useGuardian } from "../../hooks/use-guardian";
import {
  galleryHref,
  guardianPath,
  initials,
  longDate,
  mediaTotals,
  sessionExcerpt,
  sessionHref,
} from "../../lib/guardian-content";
import { ActionLink, EmptyNotice, EvolutionLabel } from "../guardian-ui";
import { PatientSelector } from "../patient-selector";
import { PatientSummary } from "../patient-summary";

const shortcuts = [
  {
    label: "Histórico de sessões",
    href: `${guardianPath}/sessoes`,
    description: "Consulte os atendimentos e suas observações.",
    Icon: CalendarDays,
    tone: "bg-navy-soft text-navy",
  },
  {
    label: "Galeria de momentos",
    href: galleryHref(),
    description: "Explore as fotografias e os vídeos publicados.",
    Icon: Images,
    tone: "bg-sage-soft text-sage-deep",
  },
  {
    label: "Relatórios terapêuticos",
    href: `${guardianPath}/relatorios`,
    description: "Leia os registros descritivos da equipe.",
    Icon: FileText,
    tone: "bg-sand-soft text-navy",
  },
];

const secondaryPanel =
  "rounded-[1.4rem] border border-sand bg-surface p-4 sm:p-6";
const sectionTitle =
  "font-heading text-2xl leading-tight tracking-tight text-navy sm:text-[1.75rem]";

function FollowUpOverview() {
  const { content } = useGuardian();
  const reduce = useReducedMotion();
  const media = mediaTotals(content.sessions.flatMap(({ media }) => media));
  const indicators = [
    {
      ...shortcuts[0],
      label: "Sessões disponibilizadas",
      count: content.sessions.length,
    },
    {
      ...shortcuts[2],
      label: "Relatórios disponíveis",
      count: content.reports.length,
    },
    {
      ...shortcuts[1],
      label: "Fotografias e vídeos",
      count: media.photos + media.videos,
    },
  ];
  return (
    <section
      aria-label="Resumo do acompanhamento"
      className="grid grid-cols-3 divide-x divide-sand overflow-hidden rounded-2xl border border-sand bg-surface"
    >
      {indicators.map(({ href, label, count, Icon }, index) => (
        <motion.div
          key={href}
          initial={reduce ? false : { opacity: 0.86, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.24,
            delay: reduce ? 0 : index * 0.045,
          }}
          className="min-w-0"
        >
          <Link
            href={href}
            className="group block h-full px-2.5 py-3 text-navy transition-colors hover:bg-sage-soft focus-visible:-outline-offset-2 sm:px-5 sm:py-4"
          >
            <span className="flex items-center justify-between gap-1 text-sage-deep">
              <Icon aria-hidden className="size-4 shrink-0 sm:size-5" />
              <ArrowUpRight
                aria-hidden
                className="hidden size-4 shrink-0 motion-safe:transition-transform group-hover:-translate-y-0.5 sm:block"
              />
            </span>
            <span className="mt-1 block font-heading text-[1.75rem] leading-none tabular-nums sm:text-4xl">
              {count}
            </span>
            <span className="mt-1 block text-[0.65rem] leading-tight font-semibold text-muted-foreground sm:text-sm">
              {label}
            </span>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}

function LatestRecords() {
  const { content } = useGuardian();
  const latest = content.sessions[0]?.session;
  const report = content.reports[0];
  return (
    <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
      <section
        aria-labelledby="ultimo-atendimento"
        className={`${secondaryPanel} border-sage/70 bg-[linear-gradient(145deg,var(--surface),var(--sage-soft))]`}
      >
        <h2
          id="ultimo-atendimento"
          className="flex items-center gap-2 text-xs font-bold tracking-wide text-sage-deep"
        >
          <CalendarDays aria-hidden className="size-4" /> Último atendimento
        </h2>
        {latest ? (
          <>
            <p className={`mt-3 ${sectionTitle}`}>{latest.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed font-semibold text-muted-foreground">
              <time dateTime={latest.date}>{longDate(latest.date)}</time> ·{" "}
              {professionals[latest.professionalId]?.name ?? "Equipe Volare"}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy">
              {sessionExcerpt(latest)}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4">
              {latest.evolution && (
                <EvolutionLabel evolution={latest.evolution} />
              )}
              <ActionLink href={sessionHref(latest.id)}>
                Ver atendimento completo
              </ActionLink>
            </div>
          </>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Os atendimentos compartilhados aparecerão aqui.
          </p>
        )}
      </section>
      <section aria-labelledby="ultimo-relatorio" className={secondaryPanel}>
        <h2
          id="ultimo-relatorio"
          className="flex items-center gap-2 text-xs font-bold tracking-wide text-sage-deep"
        >
          <FileText aria-hidden className="size-4" /> Último relatório
        </h2>
        {report ? (
          <>
            <p className={`mt-3 ${sectionTitle}`}>{report.title}</p>
            <p className="mt-1.5 text-xs leading-relaxed font-semibold text-muted-foreground">
              <time dateTime={report.createdAt}>
                {longDate(report.createdAt)}
              </time>{" "}
              · {professionals[report.professionalId]?.name ?? "Equipe Volare"}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {report.summary}
            </p>
            <ActionLink href={`${guardianPath}/relatorios/${report.id}`}>
              Ler relatório
            </ActionLink>
          </>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Os relatórios compartilhados aparecerão aqui.
          </p>
        )}
      </section>
    </div>
  );
}

function RecentUpdates() {
  const { content } = useGuardian();
  const latest = content.sessions[0]?.session;
  const report = content.reports[0];
  const media = content.sessions
    .flatMap(({ media }) => media)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const photo = media.find(({ type }) => type === "photo");
  const video = media.find(({ type }) => type === "video");
  const items = [
    photo && {
      label: "Fotografias disponibilizadas",
      date: photo.createdAt,
      href: galleryHref(photo.sessionId, "photo"),
      Icon: Images,
    },
    video && {
      label: "Vídeo disponibilizado",
      date: video.createdAt,
      href: galleryHref(video.sessionId, "video"),
      Icon: Film,
    },
    latest && {
      label: "Atendimento registrado",
      date: latest.createdAt,
      href: sessionHref(latest.id),
      Icon: CalendarDays,
    },
    report && {
      label: "Relatório publicado",
      date: report.createdAt,
      href: `${guardianPath}/relatorios/${report.id}`,
      Icon: FileText,
    },
  ]
    .filter((item) => item !== undefined)
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section aria-labelledby="atualizacoes" className={secondaryPanel}>
      <h2 id="atualizacoes" className={sectionTitle}>
        Atualizações recentes
      </h2>
      {items.length > 0 ? (
        <ul className="mt-2 divide-y divide-sand/80">
          {items.map(({ label, date, href, Icon }) => (
            <li key={label}>
              <Link
                href={href}
                className="group -mx-1.5 flex min-h-12 items-center gap-3 rounded-lg px-1.5 py-2 hover:bg-offwhite"
              >
                <Icon aria-hidden className="size-4 shrink-0 text-sage-deep" />
                <span className="min-w-0 flex-1 text-sm font-bold text-navy">
                  {label}
                  <time
                    dateTime={date}
                    className="mt-0.5 block text-xs font-medium text-muted-foreground"
                  >
                    {longDate(date)}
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
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">
          As novidades do acompanhamento aparecerão aqui.
        </p>
      )}
    </section>
  );
}

function TherapyTeam({ patient }: { patient: Patient }) {
  const team = [
    ...new Set([patient.primaryProfessionalId, ...patient.professionalIds]),
  ].flatMap((id) => (professionals[id] ? [professionals[id]] : []));
  return (
    <section aria-labelledby="equipe-terapeutica" className={secondaryPanel}>
      <h2 id="equipe-terapeutica" className={sectionTitle}>
        Equipe terapêutica
      </h2>
      {team.length ? (
        <ul className="mt-3 divide-y divide-sand/80">
          {team.map(({ id, name }) => (
            <li key={id} className="flex items-center gap-3 py-3">
              <Avatar size="lg" aria-hidden>
                <AvatarFallback className="bg-sage-soft font-heading text-sage-deep">
                  {initials(name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy">{name}</p>
                <p className="text-xs text-muted-foreground">
                  {id === patient.primaryProfessionalId
                    ? "Fisioterapeuta principal"
                    : "Fisioterapeuta da equipe"}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <HeartHandshake aria-hidden className="size-4" /> Os profissionais
          vinculados aparecerão aqui.
        </p>
      )}
    </section>
  );
}

function QuickAccess() {
  return (
    <nav aria-labelledby="acesso-rapido">
      <h2 id="acesso-rapido" className={`mb-3 ${sectionTitle}`}>
        Acesso rápido
      </h2>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {shortcuts.map(({ label, href, description, Icon, tone }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-start gap-3 rounded-2xl border border-sand bg-surface p-3.5 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 hover:border-sage sm:flex-col lg:flex-row"
          >
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone}`}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-navy">{label}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {description}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-sage-deep motion-safe:transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function GuardianHome() {
  const { guardian, patient } = useGuardian();
  const reduce = useReducedMotion();
  return (
    <div className="mx-auto max-w-[1080px] space-y-5 sm:space-y-6">
      <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-6">
        <motion.header
          initial={reduce ? false : { y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
          className="self-center py-1 sm:py-3 lg:pr-3"
        >
          <p className="mb-2 text-sm font-bold text-sage-deep sm:text-base">
            Olá, {guardian.name.split(" ")[0]}!
          </p>
          <h1 className="max-w-lg font-heading text-[clamp(2.1rem,5.8vw,4rem)] leading-[1.02] font-medium tracking-tight text-navy">
            Cada pequena conquista importa.
          </h1>
          {patient && (
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Acompanhe de perto o desenvolvimento de{" "}
              {patient.fullName.split(" ")[0]}.
            </p>
          )}
        </motion.header>
        {patient && (
          <PatientSummary
            patient={patient}
            selector={<PatientSelector onDark />}
          />
        )}
      </div>
      {patient ? (
        <motion.div
          key={patient.id}
          initial={reduce ? false : { opacity: 0.72 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.22 }}
          className="space-y-5 sm:space-y-6"
        >
          <FollowUpOverview />
          <LatestRecords />
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <RecentUpdates />
            <TherapyTeam patient={patient} />
          </div>
          <QuickAccess />
        </motion.div>
      ) : (
        <EmptyNotice
          icon={UsersRound}
          title="Nenhum paciente vinculado"
          description="Os registros ficarão disponíveis quando a clínica vincular um paciente à sua conta."
        />
      )}
    </div>
  );
}
