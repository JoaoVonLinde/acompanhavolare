import type { Evolution, TherapySession } from "@/types/guardian";
import { patientRecords } from "./patients";

function record(
  id: string,
  patient: "helena" | "laura" | "miguel",
  day: string,
  title: string,
  evolution: Evolution,
  observation: string,
  options: Partial<
    Pick<
      TherapySession,
      | "publicationStatus"
      | "guardianVisible"
      | "summary"
      | "professionalId"
      | "activities"
      | "evolutionNotes"
    >
  > = {},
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
    publicationStatus: "published",
    guardianVisible: true,
    ...options,
  };
}

export const sessionRecords = {
  helena27: record(
    "helena-2026-11-27",
    "helena",
    "27",
    "Coordenação motora e equilíbrio",
    "Melhora",
    "Durante o atendimento, Helena participou das atividades propostas e apresentou maior confiança nos exercícios de equilíbrio e coordenação. As atividades foram realizadas respeitando seu ritmo e suas necessidades.\n\nNa segunda passagem pelo circuito, ela escolheu repetir a atividade com a base verde. A fisioterapeuta permaneceu ao lado, oferecendo apoio nas transições. Helena também escolheu os blocos para a atividade de alcance e indicou quando estava pronta para uma pausa.",
    {
      summary:
        "Circuito com apoios baixos e atividades de alcance para praticar o equilíbrio e a coordenação motora.",
      activities: [
        "Percurso com apoios baixos e prática de equilíbrio na base verde.",
        "Atividade de alcance com os blocos escolhidos por Helena.",
      ],
      evolutionNotes:
        "Helena demonstrou mais confiança no circuito e escolheu repetir o exercício na base de equilíbrio.",
    },
  ),
  helena24: record(
    "helena-2026-11-24",
    "helena",
    "24",
    "Mobilidade funcional",
    "Estabilidade",
    "Helena realizou os deslocamentos com o apoio habitual e participou das pausas entre os exercícios.",
    { professionalId: "beatriz" },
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
    { publicationStatus: "unpublished" },
  ),
  helena18: record(
    "helena-2026-11-18",
    "helena",
    "18",
    "Observações terapêuticas",
    "Estabilidade",
    "Helena manteve o apoio habitual nas transições e pediu uma pausa entre as propostas de movimento.",
  ),
  helena16: record(
    "helena-2026-11-16",
    "helena",
    "16",
    "Controle postural",
    "Melhora",
    "Helena sustentou a posição sentada por mais tempo durante a brincadeira de alcance.",
  ),
  helena12: record(
    "helena-2026-11-12",
    "helena",
    "12",
    "Acompanhamento funcional",
    "Estabilidade",
    "Helena alternou atividades no tapete e deslocamentos curtos com apoio da equipe.",
  ),
  helena09: record(
    "helena-2026-11-09",
    "helena",
    "09",
    "Registro individual",
    "Estabilidade",
    "Helena percorreu uma sequência de apoios baixos com pausas escolhidas por ela.",
  ),
  helena06: record(
    "helena-2026-11-06",
    "helena",
    "06",
    "Registro em vídeo",
    "Melhora",
    "Helena escolheu os materiais e participou da preparação do percurso.",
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
  laura14: record(
    "laura-2026-11-14",
    "laura",
    "14",
    "Percurso de coordenação",
    "Melhora",
    "Laura escolheu a ordem dos obstáculos e completou o percurso com apoio nas mudanças de superfície.",
  ),
  laura10: record(
    "laura-2026-11-10",
    "laura",
    "10",
    "Mobilidade no tapete",
    "Estabilidade",
    "Laura alternou entre posições sentadas e em pé durante a brincadeira.",
  ),
  laura05: record(
    "laura-2026-11-05",
    "laura",
    "05",
    "Álbum de atividades de movimento",
    "Melhora",
    "Laura explorou diferentes superfícies e retomou as atividades após as pausas.",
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
