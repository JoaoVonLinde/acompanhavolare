"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  FileText,
  Film,
  Images,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { VolareBrand } from "@/components/shared/volare-brand";
import { professionals } from "@/mocks/professionals";
import { useGuardian } from "../hooks/use-guardian";
import { guardianPath, longDate } from "../lib/guardian-content";
import {
  ActionLink,
  EmptyNotice,
  EvolutionLabel,
  PageHeading,
  SectionHeading,
} from "./guardian-ui";
import { PhotoGallery, VideoGallery } from "./media-sections";
import { PatientSelector } from "./patient-selector";
import { PatientSummary } from "./patient-summary";
import { ReportList } from "./recent-reports";
import { SessionTimeline } from "./session-sections";

const sessionsPath = `${guardianPath}/sessoes`;
const reportsPath = `${guardianPath}/relatorios`;
const galleryPath = `${guardianPath}/galeria`;
const sheetClass =
  "max-w-3xl rounded-[1.4rem] border border-sand bg-surface p-5 sm:p-9";

export function GuardianSessions() {
  const { patient, content } = useGuardian();
  return (
    <>
      <PageHeading
        title="Sessões"
        description={
          patient
            ? `Histórico de atendimentos de ${patient.fullName}.`
            : "Histórico de atendimentos disponibilizados pela equipe."
        }
      />
      <div className="mb-5">
        <PatientSelector />
      </div>
      <SessionTimeline sessions={content.sessions} />
    </>
  );
}

function MissingRecord({
  title,
  back,
  icon,
}: {
  title: string;
  back: { href: string; label: string };
  icon: typeof ClipboardList;
}) {
  return (
    <>
      <PageHeading title={title} back={back} />
      <EmptyNotice
        icon={icon}
        title="Este registro está indisponível."
        description="Confira os registros compartilhados para o paciente selecionado."
      />
    </>
  );
}

export function GuardianSessionDetail({ id }: { id: string }) {
  const { patient, content } = useGuardian();
  const session = content.sessions.find((record) => record.id === id);
  const back = { href: sessionsPath, label: "Voltar às sessões" };
  if (!session)
    return (
      <MissingRecord
        title="Sessão terapêutica"
        back={back}
        icon={ClipboardList}
      />
    );
  const photos = content.photos.filter((photo) => photo.sessionId === id);
  const videos = content.videos.filter((video) => video.sessionId === id);
  return (
    <>
      <PageHeading
        title={session.title}
        description={`${patient?.fullName} · ${longDate(session.date)}`}
        back={back}
      />
      <article className={sheetClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-navy">
            {professionals[session.professionalId]?.name} · Fisioterapeuta
          </p>
          <EvolutionLabel evolution={session.evolution} />
        </div>
        <h2 className="mt-5 font-heading text-xl font-medium text-navy">
          Observação profissional
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {session.observation}
        </p>
        <p className="mt-5 border-t pt-3 text-xs font-semibold text-sage-deep">
          Registro fictício para demonstração
        </p>
      </article>
      {photos.length > 0 && (
        <section className="mt-9" aria-labelledby="fotos-sessao">
          <SectionHeading id="fotos-sessao" title="Fotografias da sessão" />
          <PhotoGallery key={id} photos={photos} />
        </section>
      )}
      {videos.length > 0 && (
        <section className="mt-9" aria-labelledby="videos-sessao">
          <SectionHeading id="videos-sessao" title="Vídeos da sessão" />
          <VideoGallery videos={videos} />
        </section>
      )}
    </>
  );
}

export function GuardianReports() {
  const { patient, content } = useGuardian();
  return (
    <>
      <PageHeading
        title="Relatórios terapêuticos"
        description={
          patient
            ? `Registros compartilhados sobre o acompanhamento de ${patient.fullName}.`
            : "Registros compartilhados pela equipe."
        }
      />
      <div className="mb-5">
        <PatientSelector />
      </div>
      <ReportList reports={content.reports} />
    </>
  );
}

export function GuardianReportDetail({ id }: { id: string }) {
  const { patient, content } = useGuardian();
  const report = content.reports.find((record) => record.id === id);
  const back = { href: reportsPath, label: "Voltar aos relatórios" };
  if (!report)
    return (
      <MissingRecord
        title="Relatório terapêutico"
        back={back}
        icon={FileText}
      />
    );
  const sections = [
    ["Objetivo das atividades", report.objective],
    ["Descrição do atendimento", report.activities],
    ["Observações profissionais", report.observations],
    ["Evolução observada", report.evolution],
    ["Orientações registradas", report.guidance],
  ];
  return (
    <>
      <PageHeading
        title={report.title}
        description={report.summary}
        back={back}
      />
      <article className={sheetClass}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <VolareBrand className="text-navy" />
          <p className="rounded-full bg-sage-soft px-3 py-1.5 text-xs font-bold text-sage-deep">
            Relatório fictício
          </p>
        </div>
        <dl className="grid gap-3 border-b py-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Paciente</dt>
            <dd className="mt-1 font-bold text-navy">{patient?.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Fisioterapeuta</dt>
            <dd className="mt-1 font-bold text-navy">
              {professionals[report.professionalId]?.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Data de referência
            </dt>
            <dd className="mt-1 font-bold text-navy">
              <time dateTime={report.createdAt}>
                {longDate(report.createdAt)}
              </time>
            </dd>
          </div>
        </dl>
        <div className="space-y-5 pt-5 sm:space-y-6">
          {sections.map(
            ([title, value]) =>
              value && (
                <section key={title}>
                  <h2 className="font-heading text-xl font-medium text-navy sm:text-2xl">
                    {title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {value}
                  </p>
                </section>
              ),
          )}
        </div>
      </article>
    </>
  );
}

export function GuardianGallery({ kind }: { kind?: "photos" | "videos" }) {
  const { patient, content } = useGuardian();
  if (kind) {
    const isPhotos = kind === "photos";
    return (
      <>
        <PageHeading
          title={isPhotos ? "Fotografias" : "Vídeos"}
          back={{ href: galleryPath, label: "Voltar à galeria" }}
          description={
            patient
              ? `Registros de ${patient.fullName} disponibilizados pela clínica.`
              : "Registros disponibilizados pela clínica."
          }
        />
        <div className="mb-5">
          <PatientSelector />
        </div>
        {isPhotos ? (
          <PhotoGallery key={patient?.id} photos={content.photos} />
        ) : (
          <VideoGallery videos={content.videos} />
        )}
      </>
    );
  }
  const collections = [
    {
      title: "Fotografias",
      href: `${galleryPath}/fotos`,
      image: content.photos[0]?.src,
      Icon: Images,
    },
    {
      title: "Vídeos",
      href: `${galleryPath}/videos`,
      image: content.videos[0]?.poster,
      Icon: Film,
    },
  ];
  return (
    <>
      <PageHeading
        title="Galeria"
        description="Fotografias e vídeos que a equipe compartilhou com a família."
      />
      <div className="mb-5">
        <PatientSelector />
      </div>
      <div className="grid max-w-4xl gap-5 sm:grid-cols-2">
        {collections.map(({ title, href, image, Icon }) => (
          <Link
            href={href}
            key={href}
            className="group overflow-hidden rounded-[1.4rem] border border-sand bg-surface"
          >
            <div className="relative grid aspect-[2] place-items-center overflow-hidden bg-sage-soft">
              {image ? (
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 440px, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
              ) : (
                <Icon aria-hidden className="size-8 text-sage-deep" />
              )}
            </div>
            <div className="flex items-center justify-between gap-3 p-4 font-heading text-xl font-medium text-navy sm:p-5 sm:text-2xl">
              {title}
              <ArrowUpRight
                aria-hidden
                className="size-5 text-sage-deep"
                strokeWidth={1.75}
              />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export function GuardianPatientDetail({ id }: { id: string }) {
  const { patient } = useGuardian();
  const back = { href: guardianPath, label: "Voltar ao início" };
  if (!patient || patient.id !== id)
    return (
      <MissingRecord title="Perfil do paciente" back={back} icon={UserRound} />
    );
  return (
    <>
      <PageHeading
        title="Perfil do paciente"
        description={`Código ${patient.code}`}
        back={back}
      />
      <div className="grid gap-5 md:grid-cols-2">
        <PatientSummary patient={patient} link={false} />
        <section
          aria-labelledby="equipe"
          className="rounded-[1.4rem] border border-sand bg-surface px-5 py-4 sm:px-7"
        >
          <SectionHeading id="equipe" title="Equipe de acompanhamento" />
          <ul className="space-y-3">
            {patient.professionalIds.map(
              (id) =>
                professionals[id] && (
                  <li
                    key={id}
                    className="flex items-center gap-3 border-t border-sand pt-3"
                  >
                    <Stethoscope
                      aria-hidden
                      className="size-5 text-sage-deep"
                      strokeWidth={1.65}
                    />
                    <div>
                      <p className="text-sm font-bold text-navy">
                        {professionals[id].name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {id === patient.primaryProfessionalId
                          ? "Fisioterapeuta principal"
                          : "Fisioterapeuta da equipe"}
                      </p>
                    </div>
                  </li>
                ),
            )}
          </ul>
        </section>
      </div>
      <div className="mt-4">
        <ActionLink href={sessionsPath}>Ver histórico de sessões</ActionLink>
      </div>
    </>
  );
}
