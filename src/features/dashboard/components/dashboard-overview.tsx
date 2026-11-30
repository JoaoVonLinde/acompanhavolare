"use client";

import { useState } from "react";
import { usePatients } from "@/features/patients/hooks/use-patients";
import {
  dashboardPeriods,
  getDashboardData,
  type DashboardPeriod,
} from "@/mocks/dashboard";
import { DashboardHeader } from "./dashboard-header";
import { DashboardMetrics } from "./dashboard-metrics";
import { PublicationSummary } from "./publication-summary";
import { SessionsChart } from "./sessions-chart";

export function DashboardOverview() {
  const [period, setPeriod] = useState<DashboardPeriod>("month");
  const { patients } = usePatients();
  const { metrics, publication, chart } = getDashboardData(period, patients);

  return (
    <div className="space-y-5">
      <DashboardHeader period={period} onPeriodChange={setPeriod} />
      <DashboardMetrics metrics={metrics} period={period} />
      <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.44fr)] xl:grid-cols-[minmax(0,1fr)_minmax(18.5rem,0.43fr)] xl:gap-6">
        <SessionsChart
          data={chart}
          period={period}
          scope={dashboardPeriods[period].scope}
        />
        <PublicationSummary publication={publication} period={period} />
      </div>
    </div>
  );
}
