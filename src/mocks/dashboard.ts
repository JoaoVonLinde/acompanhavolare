import type { Patient } from "@/types/patient";
import { professionals } from "./professionals";

import type {
  DashboardMetrics,
  PublicationStatus,
  TherapySessionSummary,
} from "@/types/dashboard";

export const dashboardPeriods = {
  month: {
    label: "Este mês",
    scope: "Junho a novembro · histórico mensal",
    months: 1,
  },
  days30: {
    label: "Últimos 30 dias",
    scope: "1 a 30 de novembro · por semana",
    months: 1,
  },
  months3: {
    label: "Últimos 3 meses",
    scope: "Setembro a novembro",
    months: 3,
  },
  months6: { label: "Últimos 6 meses", scope: "Junho a novembro", months: 6 },
} as const;

export type DashboardPeriod = keyof typeof dashboardPeriods;

const monthlyRecords = [
  {
    label: "Junho",
    shortLabel: "Jun",
    sessions: 72,
    published: 59,
    authorizedMedia: 35,
  },
  {
    label: "Julho",
    shortLabel: "Jul",
    sessions: 94,
    published: 75,
    authorizedMedia: 48,
  },
  {
    label: "Agosto",
    shortLabel: "Ago",
    sessions: 86,
    published: 72,
    authorizedMedia: 44,
  },
  {
    label: "Setembro",
    shortLabel: "Set",
    sessions: 118,
    published: 98,
    authorizedMedia: 59,
  },
  {
    label: "Outubro",
    shortLabel: "Out",
    sessions: 137,
    published: 110,
    authorizedMedia: 74,
  },
  {
    label: "Novembro",
    shortLabel: "Nov",
    sessions: 156,
    published: 128,
    authorizedMedia: 86,
  },
];

const novemberWeeks: TherapySessionSummary[] = [
  { label: "1 a 7 de novembro", shortLabel: "01–07", sessions: 33 },
  { label: "8 a 14 de novembro", shortLabel: "08–14", sessions: 36 },
  { label: "15 a 21 de novembro", shortLabel: "15–21", sessions: 37 },
  { label: "22 a 28 de novembro", shortLabel: "22–28", sessions: 39 },
  { label: "29 a 30 de novembro", shortLabel: "29–30", sessions: 11 },
];

export function getDashboardData(
  period: DashboardPeriod,
  patients: Patient[],
): {
  metrics: DashboardMetrics;
  publication: PublicationStatus;
  chart: TherapySessionSummary[];
} {
  const selectedMonths = monthlyRecords.slice(-dashboardPeriods[period].months);
  const registeredSessions = selectedMonths.reduce(
    (total, month) => total + month.sessions,
    0,
  );
  const published = selectedMonths.reduce(
    (total, month) => total + month.published,
    0,
  );

  return {
    metrics: {
      activePatients: patients.filter(({ status }) => status === "active")
        .length,
      activeProfessionals: Object.keys(professionals).length,
      linkedGuardians: new Set(
        patients.flatMap(({ guardianIds }) => guardianIds),
      ).size,
      registeredSessions,
    },
    publication: {
      published,
      pending: registeredSessions - published,
      authorizedMedia: selectedMonths.reduce(
        (total, month) => total + month.authorizedMedia,
        0,
      ),
    },
    chart: {
      month: monthlyRecords,
      days30: novemberWeeks,
      months3: selectedMonths,
      months6: selectedMonths,
    }[period],
  };
}
