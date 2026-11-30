import { photos } from "@/mocks/photos";
import { reports } from "@/mocks/reports";
import { sessions } from "@/mocks/sessions";
import { videos } from "@/mocks/videos";
import type {
  GuardianPublication,
  TherapyPhoto,
  TherapySession,
  TherapyVideo,
} from "@/types/guardian";
import type { Patient } from "@/types/patient";

export const guardianPath = "/responsavel";

export function linkedPatients(patients: Patient[], guardianId: string) {
  return patients.filter((patient) => patient.guardianIds.includes(guardianId));
}

function visibleRecords<T extends GuardianPublication>(
  records: T[],
  patient: Patient,
) {
  return records
    .filter(
      (record) =>
        record.patientId === patient.id &&
        record.publicationStatus === "published" &&
        record.guardianVisible,
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export type PublishedMedia<T extends TherapyPhoto | TherapyVideo> = T & {
  session: TherapySession;
};

function visibleMedia<T extends TherapyPhoto | TherapyVideo>(
  records: T[],
  patient: Patient,
  publishedSessions: TherapySession[],
): PublishedMedia<T>[] {
  return visibleRecords(records, patient).flatMap((media) => {
    const session = publishedSessions.find(({ id }) => id === media.sessionId);
    return session ? [{ ...media, session }] : [];
  });
}

export function getGuardianContent(guardianId: string, patient?: Patient) {
  if (!patient?.guardianIds.includes(guardianId)) {
    return { sessions: [], reports: [], photos: [], videos: [] };
  }
  const publishedSessions = visibleRecords(sessions, patient);
  return {
    sessions: publishedSessions,
    reports: visibleRecords(reports, patient),
    photos: visibleMedia(photos, patient, publishedSessions),
    videos: visibleMedia(videos, patient, publishedSessions),
  };
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

const longDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function longDate(date: string) {
  return longDateFormatter.format(new Date(`${date}T00:00:00Z`));
}
