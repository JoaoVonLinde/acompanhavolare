export type Professional = { id: string; name: string };
export type Guardian = { id: string; name: string };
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
