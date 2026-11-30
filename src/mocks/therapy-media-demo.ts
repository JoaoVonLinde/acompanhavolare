import type { TherapySession } from "@/types/guardian";
import { sessionRecords } from "./sessions";

type MediaDemo = [
  session: TherapySession,
  photos: number,
  videos: number,
  startAsset: number,
];

export const therapyMediaDemo: MediaDemo[] = [
  [sessionRecords.helena27, 8, 2, 0],
  [sessionRecords.helena24, 5, 3, 3],
  [sessionRecords.helena20, 15, 4, 5],
  [sessionRecords.helena16, 30, 6, 8],
  [sessionRecords.helena12, 42, 8, 7],
  [sessionRecords.helena09, 1, 0, 13],
  [sessionRecords.helena06, 0, 1, 4],
  [sessionRecords.helena30, 1, 1, 6],
  [sessionRecords.laura26, 1, 1, 7],
  [sessionRecords.laura23, 5, 0, 9],
  [sessionRecords.laura18, 8, 0, 10],
  [sessionRecords.laura14, 15, 0, 2],
  [sessionRecords.laura10, 30, 0, 3],
  [sessionRecords.laura05, 88, 12, 4],
  [sessionRecords.miguel27, 1, 0, 12],
];

export function mediaRecord(session: TherapySession, order: number) {
  return {
    sessionId: session.id,
    patientId: session.patientId,
    professionalId: session.professionalId,
    createdAt: session.createdAt,
    publicationStatus: session.publicationStatus,
    guardianVisible: session.guardianVisible,
    order,
  };
}
