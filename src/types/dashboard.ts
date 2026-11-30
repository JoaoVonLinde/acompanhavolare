export type Professional = { id: string; name: string };
export type Guardian = { id: string; name: string };
export type PatientStatus = "Ativo" | "Inativo";

export type Patient = {
  id: string;
  name: string;
  initials: string;
  age: number;
  guardianId: Guardian["id"];
  professionalId: Professional["id"];
  lastSession: string;
  status: PatientStatus;
  avatarTone: "sage" | "navy" | "sand" | "rose" | "amber";
};

export type DashboardMetrics = {
  activePatients: number;
  activeProfessionals: number;
  linkedGuardians: number;
  registeredSessions: number;
};

export type TherapySessionSummary = {
  label: string;
  shortLabel: string;
  sessions: number;
};

export type PublicationStatus = {
  published: number;
  pending: number;
  authorizedMedia: number;
};

export type DashboardActivity = {
  id: string;
  kind: "session" | "media" | "patient" | "update" | "publication";
  actor: string;
  action: string;
  subject?: string;
  dateTime: string;
  timeLabel: string;
};
