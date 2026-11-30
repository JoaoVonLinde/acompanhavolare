import type { Evolution, TherapySession } from "@/types/guardian";
import { patientRecords } from "./patients";

function record(
  id: string,
  patient: "helena" | "laura" | "miguel",
  day: string,
  title: string,
  evolution: Evolution,
  observation: string,
  publicationStatus: TherapySession["publicationStatus"] = "published",
  guardianVisible = true,
): TherapySession {
  const date = `2026-11-${day}`;
  return {
    id,
    patientId: patientRecords[patient].id,
    professionalId: patientRecords[patient].primaryProfessionalId,
    date,
    createdAt: date,
    title,
    evolution,
    observation,
    publicationStatus,
    guardianVisible,
  };
}

export const sessionRecords = {
  helena27: record(
    "helena-2026-11-27",
    "helena",
    "27",
    "Coordenação motora e equilíbrio",
    "Melhora",
    "Durante o atendimento, Helena participou das atividades propostas e apresentou maior confiança durante os exercícios de equilíbrio e coordenação. As atividades foram realizadas respeitando seu ritmo e suas necessidades.",
  ),
  helena24: record(
    "helena-2026-11-24",
    "helena",
    "24",
    "Mobilidade funcional",
    "Estabilidade",
    "Helena realizou os deslocamentos com o apoio habitual e participou das pausas entre os exercícios.",
  ),
  helena20: record(
    "helena-2026-11-20",
    "helena",
    "20",
    "Atividades motoras",
    "Melhora",
    "Helena experimentou novas formas de alcançar e organizar os materiais durante as atividades.",
  ),
  helena30: record(
    "helena-2026-11-30",
    "helena",
    "30",
    "Percurso motor",
    "Estabilidade",
    "Registro em preparação pela equipe.",
    "unpublished",
  ),
  laura26: record(
    "laura-2026-11-26",
    "laura",
    "26",
    "Exploração de movimentos",
    "Melhora",
    "Laura completou o percurso com menos apoio e escolheu repetir a atividade.",
  ),
  laura23: record(
    "laura-2026-11-23",
    "laura",
    "23",
    "Equilíbrio com apoio",
    "Piora",
    "Laura precisou de mais apoio que na sessão anterior. A equipe adaptou o percurso e fez pausas conforme sua disposição.",
  ),
  laura18: record(
    "laura-2026-11-18",
    "laura",
    "18",
    "Alcance e coordenação",
    "Estabilidade",
    "Laura realizou as atividades de alcance com o apoio habitual e escolheu os brinquedos usados na sessão.",
  ),
  miguel27: record(
    "miguel-2026-11-27",
    "miguel",
    "27",
    "Circuito de mobilidade",
    "Estabilidade",
    "Miguel completou o circuito com o apoio habitual.",
  ),
};

export const sessions = Object.values(sessionRecords);
