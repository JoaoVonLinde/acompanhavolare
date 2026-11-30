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
  summary?: string;
  observation: string;
  evolution: Evolution;
}

export interface TherapyReport extends GuardianPublication {
  sessionId?: string;
  title: string;
  summary: string;
  objective: string;
  activities: string;
  observations: string;
  evolution: string;
  guidance?: string;
}

interface MediaRecord extends GuardianPublication {
  sessionId: string;
  title: string;
  description: string;
  order: number;
  width?: number;
  height?: number;
}

export interface TherapyPhoto extends MediaRecord {
  type: "photo";
  src: string;
  alt: string;
}

export interface TherapyVideo extends MediaRecord {
  type: "video";
  poster: string;
  src?: string;
  durationSeconds?: number;
}

export type TherapyMedia = TherapyPhoto | TherapyVideo;

export type TherapyPublication =
  | {
      kind: "session";
      session: TherapySession;
      media: TherapyMedia[];
      reports: TherapyReport[];
    }
  | { kind: "report"; report: TherapyReport };
