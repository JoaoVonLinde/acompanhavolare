import type { TherapyReport, TherapySession } from "@/types/guardian";
import { sessionRecords } from "./sessions";

function report(
  session: TherapySession,
  title: string,
  summary: string,
  objective: string,
  activities: string,
  guidance?: string,
): TherapyReport {
  return {
    id: `relatorio-${session.id}`,
    sessionId: session.id,
    patientId: session.patientId,
    professionalId: session.professionalId,
    createdAt: session.createdAt,
    publicationStatus: session.publicationStatus,
    guardianVisible: session.guardianVisible,
    title,
    summary,
    objective,
    activities,
    observations: session.observation,
    evolution: session.evolution,
    guidance,
  };
}

export const reports = [
  report(
    sessionRecords.helena27,
    "Evolução terapêutica — Novembro",
    "Participação e confiança de Helena nas propostas de equilíbrio e coordenação.",
    "Observar a coordenação e a confiança de Helena em diferentes superfícies.",
    "Circuito com apoios baixos e atividades de alcance com o material escolhido por Helena.",
    "Retomar com a equipe as atividades de que Helena mais gostou.",
  ),
  report(
    sessionRecords.helena20,
    "Acompanhamento das atividades motoras",
    "Registro sobre o uso de brinquedos e materiais nas atividades de alcance.",
    "Observar os movimentos durante a exploração dos materiais.",
    "Organização de blocos e objetos em diferentes posições no tapete.",
  ),
  {
    ...report(
      sessionRecords.helena20,
      "Registro de acompanhamento funcional",
      "Observações sobre a participação de Helena nos exercícios de mobilidade.",
      "Acompanhar a participação nas transições durante as atividades.",
      "Alternância entre brincadeiras sentadas e deslocamentos curtos.",
    ),
    id: "relatorio-helena-2026-11-13",
    sessionId: undefined,
    createdAt: "2026-11-13",
    observations:
      "Helena participou dos deslocamentos com o apoio habitual e indicou quando queria fazer uma pausa.",
    evolution: "Estabilidade",
  },
  report(
    sessionRecords.helena30,
    "Registro em revisão — Novembro",
    "Resumo em preparação pela equipe.",
    "Revisar as observações do percurso.",
    "Percurso motor com pausas.",
  ),
  report(
    sessionRecords.laura26,
    "Participação nas atividades de movimento",
    "Anotações de Laura durante as atividades de exploração motora.",
    "Observar a autonomia de Laura durante o percurso.",
    "Atividades de exploração em superfícies baixas com apoio disponível.",
  ),
  report(
    sessionRecords.laura23,
    "Registro de equilíbrio com apoio",
    "Ajustes no percurso para acompanhar o ritmo de Laura.",
    "Identificar o apoio necessário durante os deslocamentos.",
    "Percurso encurtado, com pausas e apoio próximo da profissional.",
  ),
] satisfies TherapyReport[];
