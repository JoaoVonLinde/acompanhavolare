import type { ComponentProps, ReactNode } from "react";
import { CircleAlert, ClipboardList, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header>
      <h1 className="font-heading text-display">{title}</h1>
      <p className="mt-4 max-w-[58ch] text-base leading-relaxed">
        {description}
      </p>
    </header>
  );
}

export function SectionHeader({
  id,
  number,
  title,
  description,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-6 flex items-start gap-3 sm:gap-4">
      <span
        aria-hidden
        className="pt-2 text-xs font-bold text-sage-deep tabular-nums"
      >
        {number}
      </span>
      <div>
        <h2 id={id} className="font-heading text-editorial">
          {title}
        </h2>
        <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
    </header>
  );
}

function State({
  kind,
  title,
  description,
  action,
}: {
  kind: "empty" | "error";
  title: string;
  description: string;
  action?: ReactNode;
}) {
  const Icon = kind === "error" ? CircleAlert : ClipboardList;
  return (
    <div className="flex flex-col items-center rounded-xl border bg-surface p-6 text-center">
      <Icon
        aria-hidden
        strokeWidth={1.75}
        className={cn(
          "mb-3 size-8",
          kind === "error" ? "text-error" : "text-sage-deep",
        )}
      />
      <p className="font-semibold">{title}</p>
      <p className="mt-2 max-w-xs text-sm text-muted-foreground">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

type StateProps = Omit<ComponentProps<typeof State>, "kind">;
export function EmptyState(props: StateProps) {
  return <State kind="empty" {...props} />;
}
export function ErrorState(props: StateProps) {
  return <State kind="error" {...props} />;
}

export function LoadingState({
  label = "Carregando conteúdo",
}: {
  label?: string;
}) {
  return (
    <div role="status" className="space-y-3 rounded-xl border bg-surface p-6">
      <span className="sr-only">{label}</span>
      <div aria-hidden className="space-y-3">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
}

const statusStyles = {
  success: "bg-success-surface text-success",
  warning: "bg-warning-surface text-warning",
  error: "bg-error-surface text-error",
  information: "bg-information-surface text-information",
  neutral: "bg-muted text-muted-foreground",
};

export function StatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof statusStyles;
  children: ReactNode;
}) {
  return (
    <Badge variant="secondary" className={statusStyles[tone]}>
      {children}
    </Badge>
  );
}

export function SearchInput({
  className,
  label,
  ...props
}: ComponentProps<typeof Input> & { label: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input type="search" aria-label={label} className="pl-9" {...props} />
    </div>
  );
}

export function IconButton({
  label,
  ...props
}: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={label}
      {...props}
    />
  );
}

export function InfoCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <Card className="shadow-raised">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}

export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && (
        <p
          id={`${id}-hint`}
          className="text-xs leading-relaxed text-muted-foreground"
        >
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
