import { photos } from "@/mocks/photos";
import { reports } from "@/mocks/reports";
import { sessions } from "@/mocks/sessions";
import { videos } from "@/mocks/videos";
import type {
  GuardianPublication,
  PublishedSession,
  TherapyMedia,
  TherapyReport,
  TherapySession,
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

const therapyMedia: TherapyMedia[] = [...photos, ...videos];

export function getGuardianContent(
  guardianId: string,
  patient?: Patient,
): {
  sessions: PublishedSession[];
  reports: TherapyReport[];
} {
  if (!patient?.guardianIds.includes(guardianId)) {
    return { sessions: [], reports: [] };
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
  return {
    sessions: publishedSessions.map((session) => ({
      session,
      media: (mediaBySession.get(session.id) ?? []).sort(
        (a, b) => a.order - b.order,
      ),
      reports: reportsBySession.get(session.id) ?? [],
    })),
    reports: publishedReports,
  };
}

export function mediaTotals(media: readonly TherapyMedia[]) {
  const photos = media.filter(({ type }) => type === "photo").length;
  return { photos, videos: media.length - photos };
}

export function mediaLabel(media: readonly TherapyMedia[]) {
  const { photos, videos } = mediaTotals(media);
  return [
    photos > 0 && `${photos} ${photos === 1 ? "fotografia" : "fotografias"}`,
    videos > 0 && `${videos} ${videos === 1 ? "vídeo" : "vídeos"}`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function sessionExcerpt(session: TherapySession) {
  const text = session.summary ?? session.observation.split("\n\n")[0];
  if (text.length <= 165) return text;
  return `${text.slice(0, 165).replace(/\s+\S*$/, "")}…`;
}

export function sessionHref(id: string) {
  return `${guardianPath}/sessoes/${encodeURIComponent(id)}`;
}

export function galleryHref(id?: string, type?: TherapyMedia["type"]) {
  const collection =
    type === "photo" ? "/fotos" : type === "video" ? "/videos" : "";
  return `${guardianPath}/galeria${collection}${id ? `?sessionId=${encodeURIComponent(id)}` : ""}`;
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
