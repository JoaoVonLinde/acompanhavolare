import type { DashboardActivity } from "@/types/dashboard";
import { demoAdministrator } from "./auth";
import { patientRecords } from "./patients";
import { professionals } from "./professionals";

export const dashboardActivities: DashboardActivity[] = [
  {
    id: "session-helena",
    kind: "session",
    actor: professionals.mariana.name,
    action: "registrou uma nova sessão de",
    subject: patientRecords.helena.fullName,
    dateTime: "2026-11-30T10:42:00-03:00",
    timeLabel: "30 nov. · 10:42",
  },
  {
    id: "media-miguel",
    kind: "media",
    actor: professionals.camila.name,
    action: "disponibilizou um vídeo para os responsáveis de",
    subject: patientRecords.miguel.fullName,
    dateTime: "2026-11-30T09:18:00-03:00",
    timeLabel: "30 nov. · 09:18",
  },
  {
    id: "patient-pedro",
    kind: "patient",
    actor: demoAdministrator.name,
    action: "cadastrou um novo paciente.",
    dateTime: "2026-11-27T16:30:00-03:00",
    timeLabel: "27 nov. · 16:30",
  },
  {
    id: "update-pedro",
    kind: "update",
    actor: professionals.beatriz.name,
    action: "atualizou um registro terapêutico.",
    dateTime: "2026-11-27T14:05:00-03:00",
    timeLabel: "27 nov. · 14:05",
  },
  {
    id: "publication-laura",
    kind: "publication",
    actor: professionals.mariana.name,
    action: "liberou uma sessão para os responsáveis de",
    subject: patientRecords.laura.fullName,
    dateTime: "2026-11-26T11:12:00-03:00",
    timeLabel: "26 nov. · 11:12",
  },
];
