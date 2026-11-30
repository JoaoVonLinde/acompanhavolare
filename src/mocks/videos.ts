import type { TherapySession, TherapyVideo } from "@/types/guardian";
import { sessionRecords } from "./sessions";

function preview(
  session: TherapySession,
  title: string,
  description: string,
  posterNumber: number,
): TherapyVideo {
  return {
    id: `video-${session.id}`,
    sessionId: session.id,
    patientId: session.patientId,
    professionalId: session.professionalId,
    createdAt: session.createdAt,
    publicationStatus: session.publicationStatus,
    guardianVisible: session.guardianVisible,
    poster: `/images/therapy/terapia-${posterNumber}.webp`,
    title,
    description,
  };
}

export const videos = [
  preview(
    sessionRecords.helena27,
    "Exercícios de equilíbrio",
    "Prática em uma base de equilíbrio com apoio da fisioterapeuta.",
    1,
  ),
  preview(
    sessionRecords.helena24,
    "Desenvolvimento da mobilidade",
    "Deslocamentos curtos em um percurso com obstáculos baixos.",
    3,
  ),
  preview(
    sessionRecords.laura26,
    "Atividades de coordenação",
    "Exploração de materiais e movimentos de alcance durante a sessão.",
    7,
  ),
  preview(
    sessionRecords.helena30,
    "Participação nas atividades terapêuticas",
    "Registro em preparação pela equipe.",
    6,
  ),
];
