import {
  ClipboardCheck,
  ContactRound,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations";
import type { DashboardPeriod } from "@/mocks/dashboard";
import type { DashboardMetrics as Metrics } from "@/types/dashboard";
import { MetricCard } from "./metric-card";

const metricItems = [
  {
    key: "activePatients",
    title: "Pacientes ativos",
    description: "Em acompanhamento terapêutico",
    Icon: UsersRound,
  },
  {
    key: "activeProfessionals",
    title: "Fisioterapeutas",
    description: "Profissionais ativos",
    Icon: Stethoscope,
  },
  {
    key: "linkedGuardians",
    title: "Pais e responsáveis",
    description: "Vinculados aos pacientes",
    Icon: ContactRound,
  },
  {
    key: "registeredSessions",
    title: "Sessões registradas",
    description: "Registros no período selecionado",
    Icon: ClipboardCheck,
  },
] as const;

export function DashboardMetrics({
  metrics,
  period,
}: {
  metrics: Metrics;
  period: DashboardPeriod;
}) {
  return (
    <section aria-label="Indicadores operacionais">
      <StaggerContainer className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 xl:gap-5">
        {metricItems.map(({ key, title, description, Icon }) => (
          <StaggerItem key={key} className="min-w-0">
            <MetricCard
              title={title}
              value={metrics[key]}
              description={description}
              Icon={Icon}
              period={key === "registeredSessions" ? period : undefined}
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
