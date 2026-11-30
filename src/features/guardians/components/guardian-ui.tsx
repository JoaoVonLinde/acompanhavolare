import Link from "next/link";
import { ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Evolution } from "@/types/guardian";

const evolutionStyles: Record<Evolution, string> = {
  Melhora: "bg-sage-soft text-sage-deep",
  Estabilidade: "bg-navy-soft text-navy",
  Piora: "bg-warning-surface text-warning",
};

export function EvolutionLabel({ evolution }: { evolution: Evolution }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        evolutionStyles[evolution],
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {evolution}
    </span>
  );
}

export function SectionHeading({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  action?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex min-h-11 flex-wrap items-center justify-between gap-x-3 sm:mb-4">
      <h2
        id={id}
        className="font-heading text-[1.7rem] leading-tight font-medium tracking-tight text-navy sm:text-[2rem]"
      >
        {title}
      </h2>
      {action && <ActionLink href={action.href}>{action.label}</ActionLink>}
      {children}
    </div>
  );
}

export function ActionLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm font-bold text-sage-deep underline-offset-4 hover:underline"
    >
      {children}{" "}
      <ArrowRight aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
    </Link>
  );
}

export function PageHeading({
  title,
  description,
  back,
}: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mb-6 sm:mb-8">
      {back && (
        <Link
          href={back.href}
          className="mb-2 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-sage-deep hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" /> {back.label}
        </Link>
      )}
      <h1 className="font-heading text-editorial text-navy">{title}</h1>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}

export function EmptyNotice({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-sand bg-surface p-5 sm:p-7">
      <span className="mb-3 grid size-11 place-items-center rounded-full bg-sage-soft text-sage-deep">
        <Icon aria-hidden className="size-5" strokeWidth={1.65} />
      </span>
      <p className="font-heading text-xl font-medium text-navy">{title}</p>
      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
