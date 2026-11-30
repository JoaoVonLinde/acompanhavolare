"use client";

import { useId } from "react";
import { useReducedMotion } from "motion/react";
import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { motionTiming } from "@/components/animations";
import type { DashboardPeriod } from "@/mocks/dashboard";
import type { TherapySessionSummary } from "@/types/dashboard";

const config = {
  sessions: { label: "Sessões registradas", color: "var(--sage)" },
} satisfies ChartConfig;

export function SessionsChart({
  data,
  period,
  scope,
}: {
  data: TherapySessionSummary[];
  period: DashboardPeriod;
  scope: string;
}) {
  const titleId = useId();
  const summaryId = useId();
  const reducedMotion = useReducedMotion();

  return (
    <figure
      aria-labelledby={titleId}
      aria-describedby={summaryId}
      className="min-w-0 rounded-xl border border-border/80 bg-surface px-3.5 pt-4 pb-3.5 sm:px-5"
    >
      <figcaption>
        <h2
          id={titleId}
          className="text-lg leading-snug font-bold tracking-[-0.025em] text-navy"
        >
          Sessões terapêuticas
        </h2>
        <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">
          {period === "days30"
            ? "Registros de atendimentos por semana."
            : "Registros de atendimentos ao longo dos meses."}
        </p>
      </figcaption>
      <p id={summaryId} className="sr-only">
        {scope}.{" "}
        {data
          .map(({ label, sessions }) => `${label}: ${sessions} sessões`)
          .join(". ")}
        .
      </p>
      <ChartContainer
        config={config}
        className="mt-3 h-46 w-full min-w-0 aspect-auto text-[0.6875rem] sm:text-xs [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-ring"
        initialDimension={{ width: 260, height: 192 }}
      >
        <BarChart
          accessibilityLayer
          data={data}
          margin={{ top: 9, right: 4, bottom: 0, left: 0 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="var(--sand)"
            strokeDasharray="3 5"
            opacity={0.65}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={38}
            tickMargin={5}
            allowDecimals={false}
          />
          <XAxis
            dataKey="shortLabel"
            tickLine={false}
            axisLine={false}
            tickMargin={9}
            interval={0}
            minTickGap={0}
            height={25}
          />
          <ChartTooltip
            cursor={{ fill: "var(--sand-soft)", opacity: 0.65 }}
            content={
              <ChartTooltipContent
                className="bg-surface shadow-float"
                labelFormatter={(label) =>
                  data.find(({ shortLabel }) => shortLabel === label)?.label ??
                  label
                }
              />
            }
          />
          <Bar
            key={period}
            dataKey="sessions"
            fill="var(--color-sessions)"
            maxBarSize={48}
            radius={[5, 5, 0, 0]}
            isAnimationActive={reducedMotion ? false : "auto"}
            animationDuration={motionTiming.special * 1000}
            animationBegin={0}
          >
            {data.map(({ label }, index) => (
              <Cell
                key={label}
                fill={
                  index === data.length - 1
                    ? "var(--navy)"
                    : "var(--color-sessions)"
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border/55 pt-2.5 text-xs text-muted-foreground">
        <span>{scope}</span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-[2px] bg-navy" />{" "}
          {period === "days30" ? "Último intervalo" : "Novembro"}
        </span>
      </div>
    </figure>
  );
}
