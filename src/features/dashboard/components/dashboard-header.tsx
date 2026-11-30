import Link from "next/link";
import { CalendarDays, Plus } from "lucide-react";
import { SlideIn } from "@/components/animations";
import { adminModules } from "@/components/layout/admin/admin-navigation";
import { buttonVariants } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { demoAdministrator } from "@/mocks/auth";
import { dashboardPeriods, type DashboardPeriod } from "@/mocks/dashboard";

const periodOptions = Object.entries(dashboardPeriods).map(
  ([value, { label }]) => ({ value: value as DashboardPeriod, label }),
);

export function DashboardHeader({
  period,
  onPeriodChange,
}: {
  period: DashboardPeriod;
  onPeriodChange: (period: DashboardPeriod) => void;
}) {
  return (
    <SlideIn>
      <header className="flex flex-col gap-4 border-b border-border/80 pb-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="mb-2.5 flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-sage-deep uppercase">
            <span aria-hidden className="h-0.5 w-5 rounded-full bg-sage-deep" />{" "}
            Gestão clínica
          </p>
          <h1 className="font-heading text-editorial text-navy">
            Olá, {demoAdministrator.firstName}. Seja bem-vinda.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Acompanhe as informações e atividades da sua clínica em um só lugar.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <Select
            items={periodOptions}
            value={period}
            onValueChange={(value) => {
              if (value) onPeriodChange(value);
            }}
          >
            <SelectTrigger
              aria-label="Período do painel"
              className="border-border px-2.5 text-[0.8125rem] data-[size=default]:h-10 compact:px-3 sm:min-w-36 sm:text-sm"
            >
              <CalendarDays
                aria-hidden
                className="text-muted-foreground"
                strokeWidth={1.75}
              />
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              align="start"
              alignItemWithTrigger={false}
              className="min-w-42"
            >
              {periodOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Link
            href={`${adminModules.pacientes.path}?acao=novo`}
            className={buttonVariants({
              className:
                "px-2.5 text-[0.8125rem] compact:px-3 sm:px-4 sm:text-sm",
            })}
          >
            <Plus aria-hidden strokeWidth={1.75} /> Novo paciente
          </Link>
        </div>
      </header>
    </SlideIn>
  );
}
