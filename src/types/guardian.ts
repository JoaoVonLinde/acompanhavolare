export type PublicationStatus = "published" | "unpublished";
export type Evolution = "Melhora" | "Estabilidade" | "Piora";

export interface GuardianPublication {
  id: string;
  patientId: string;
  professionalId: string;
  createdAt: string;
  publicationStatus: PublicationStatus;
  guardianVisible: boolean;
}

export interface TherapySession extends GuardianPublication {
  date: string;
  title: string;
  observation: string;
  evolution: Evolution;
}

export interface TherapyReport extends GuardianPublication {
  title: string;
  summary: string;
  objective: string;
  activities: string;
  observations: string;
  evolution: string;
  guidance?: string;
}

interface TherapyMedia extends GuardianPublication {
  sessionId: string;
  title: string;
  description: string;
}

export interface TherapyPhoto extends TherapyMedia {
  src: string;
  alt: string;
}

export interface TherapyVideo extends TherapyMedia {
  poster: string;
  src?: string;
  durationSeconds?: number;
}
