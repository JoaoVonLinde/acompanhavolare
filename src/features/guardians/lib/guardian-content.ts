import { photos } from "@/mocks/photos";
import { reports } from "@/mocks/reports";
import { sessions } from "@/mocks/sessions";
import { videos } from "@/mocks/videos";
import type {
  GuardianPublication,
  TherapyMedia,
  TherapyPublication,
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

function groupBySession<T extends { sessionId?: string }>(records: T[]) {
  const grouped = new Map<string, T[]>();
  for (const record of records) {
    if (!record.sessionId) continue;
    const group = grouped.get(record.sessionId);
    if (group) group.push(record);
    else grouped.set(record.sessionId, [record]);
  }
  return grouped;
}

export function publicationDate(publication: TherapyPublication) {
  return publication.kind === "session"
    ? publication.session.createdAt
    : publication.report.createdAt;
}

const therapyMedia: TherapyMedia[] = [...photos, ...videos];

export function getGuardianContent(guardianId: string, patient?: Patient) {
  if (!patient?.guardianIds.includes(guardianId)) {
    return { sessions: [], reports: [], publications: [] };
  }
  const publishedSessions = visibleRecords(sessions, patient).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const sessionIds = new Set(publishedSessions.map(({ id }) => id));
  const publishedReports = visibleRecords(reports, patient).filter(
    ({ sessionId }) => !sessionId || sessionIds.has(sessionId),
  );
  const mediaBySession = groupBySession(visibleRecords(therapyMedia, patient));
  const reportsBySession = groupBySession(publishedReports);
  const publications: TherapyPublication[] = publishedSessions.map(
    (session) => ({
      kind: "session",
      session,
      media: (mediaBySession.get(session.id) ?? []).sort(
        (a, b) => a.order - b.order,
      ),
      reports: reportsBySession.get(session.id) ?? [],
    }),
  );
  for (const report of publishedReports) {
    if (!report.sessionId) publications.push({ kind: "report", report });
  }
  return {
    sessions: publishedSessions,
    reports: publishedReports,
    publications: publications.sort((a, b) =>
      publicationDate(b).localeCompare(publicationDate(a)),
    ),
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
  return longDateFormatter.format(new Date(`${date.slice(0, 10)}T00:00:00Z`));
}
