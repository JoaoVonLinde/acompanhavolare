"use client";

import { UsersRound } from "lucide-react";
import { ContentTransition, Reveal } from "@/components/animations";
import { useGuardian } from "../hooks/use-guardian";
import { guardianPath } from "../lib/guardian-content";
import { EmptyNotice, SectionHeading } from "./guardian-ui";
import { PhotoGallery, VideoGallery } from "./media-sections";
import { PatientSelector } from "./patient-selector";
import { PatientSummary } from "./patient-summary";
import { ReportList } from "./recent-reports";
import { LatestSession, SessionTimeline } from "./session-sections";
import { WelcomeHeader } from "./welcome-header";

export function GuardianHome() {
  const { guardian, patient, content } = useGuardian();
  const { sessions, reports, photos, videos } = content;
  const latest = sessions[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      <WelcomeHeader
        guardianName={guardian.name.split(" ")[0]}
        patientName={patient?.fullName.split(" ")[0]}
      />
      {patient ? (
        <>
          <div className="grid gap-6 md:grid-cols-[0.86fr_1.14fr] md:gap-5 lg:gap-6">
            <section
              aria-labelledby="paciente-vinculado"
              className="flex flex-col"
            >
              <SectionHeading id="paciente-vinculado" title="Paciente">
                <PatientSelector />
              </SectionHeading>
              <ContentTransition key={patient.id} className="flex-1">
                <PatientSummary patient={patient} />
              </ContentTransition>
            </section>
            <ContentTransition key={`sessao-${patient.id}`} className="flex">
              <LatestSession
                session={latest}
                photoCount={
                  photos.filter(({ sessionId }) => sessionId === latest?.id)
                    .length
                }
                videoCount={
                  videos.filter(({ sessionId }) => sessionId === latest?.id)
                    .length
                }
              />
            </ContentTransition>
          </div>
          <ContentTransition
            key={patient.id}
            className="space-y-9 sm:space-y-11 lg:space-y-13"
          >
            <section aria-labelledby="evolucao">
              <Reveal>
                <SectionHeading
                  id="evolucao"
                  title="Acompanhando sua evolução"
                  action={{
                    href: `${guardianPath}/sessoes`,
                    label: "Ver todas as sessões",
                  }}
                />
                <SessionTimeline
                  sessions={sessions.slice(0, 3)}
                  featuredId={latest?.id}
                />
              </Reveal>
            </section>
            <section aria-labelledby="fotos-recentes">
              <Reveal>
                <SectionHeading
                  id="fotos-recentes"
                  title="Memórias do cuidado"
                  action={{
                    href: `${guardianPath}/galeria/fotos`,
                    label: "Ver todas as fotografias",
                  }}
                />
                <PhotoGallery photos={photos.slice(0, 4)} />
              </Reveal>
            </section>
            <section aria-labelledby="videos-recentes">
              <Reveal>
                <SectionHeading
                  id="videos-recentes"
                  title="Momentos de evolução"
                  action={{
                    href: `${guardianPath}/galeria/videos`,
                    label: "Ver todos os vídeos",
                  }}
                />
                <VideoGallery videos={videos.slice(0, 3)} />
              </Reveal>
            </section>
            <section aria-labelledby="relatorios-recentes">
              <Reveal>
                <SectionHeading
                  id="relatorios-recentes"
                  title="Relatórios terapêuticos"
                  action={{
                    href: `${guardianPath}/relatorios`,
                    label: "Ver todos os relatórios",
                  }}
                />
                <ReportList reports={reports.slice(0, 3)} />
              </Reveal>
            </section>
          </ContentTransition>
        </>
      ) : (
        <EmptyNotice
          icon={UsersRound}
          title="Nenhum paciente vinculado por enquanto."
          description="Quando a clínica vincular um paciente à sua conta, você poderá acompanhar os atendimentos por aqui."
        />
      )}
    </div>
  );
}
