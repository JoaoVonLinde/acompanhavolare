import type { TherapyPhoto, TherapySession } from "@/types/guardian";
import { sessionRecords } from "./sessions";

function photo(
  number: number,
  session: TherapySession,
  title: string,
  description: string,
  guardianVisible = session.guardianVisible,
): TherapyPhoto {
  return {
    id: `foto-${number}`,
    sessionId: session.id,
    patientId: session.patientId,
    professionalId: session.professionalId,
    createdAt: session.createdAt,
    publicationStatus: session.publicationStatus,
    guardianVisible,
    src: `/images/therapy/terapia-${number}.webp`,
    title,
    description,
    alt: description,
  };
}

export const photos = [
  photo(
    1,
    sessionRecords.helena27,
    "Praticando o equilíbrio",
    "Pés com meias sobre uma base de equilíbrio verde, com apoio da fisioterapeuta.",
  ),
  photo(
    2,
    sessionRecords.helena27,
    "Brincar e alcançar",
    "Mãos alcançando blocos de madeira sobre um tapete.",
  ),
  photo(
    3,
    sessionRecords.helena24,
    "Passos no percurso",
    "Pernas durante a passagem por um percurso com obstáculos baixos.",
  ),
  photo(
    4,
    sessionRecords.helena24,
    "Preparando os materiais",
    "Bolas de fisioterapia em um canto iluminado da clínica.",
  ),
  photo(
    5,
    sessionRecords.helena20,
    "Atividade com bola",
    "Mãos conduzindo uma bola macia durante a atividade motora.",
  ),
  photo(
    6,
    sessionRecords.helena30,
    "Apoios do percurso",
    "Pés sobre apoios texturizados de madeira.",
  ),
  photo(
    7,
    sessionRecords.laura26,
    "Explorando as argolas",
    "Mãos da fisioterapeuta organizando argolas para o exercício.",
  ),
  photo(
    8,
    sessionRecords.laura26,
    "Caminho de equilíbrio",
    "Pernas seguindo uma linha marcada no chão da clínica.",
  ),
  photo(
    9,
    sessionRecords.laura23,
    "Alcance e atenção",
    "Mãos empilhando cilindros de madeira.",
  ),
  photo(
    10,
    sessionRecords.laura18,
    "Pequenos obstáculos",
    "Pés passando por cima de uma barra de espuma.",
  ),
  photo(
    11,
    sessionRecords.laura18,
    "Materiais da sessão",
    "Equipamentos terapêuticos organizados sobre um tapete neutro.",
    false,
  ),
  photo(
    12,
    sessionRecords.miguel27,
    "Percurso com apoio",
    "Trave baixa de madeira em uma sala iluminada.",
  ),
];
