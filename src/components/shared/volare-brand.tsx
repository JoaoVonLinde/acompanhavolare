import Link from "next/link";
import { cn } from "@/lib/utils";

export function VolareBrand({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-flex flex-col items-start text-current", className)}
    >
      <span className="text-[0.625rem] leading-none font-bold tracking-[0.2em] uppercase">
        Instituto
      </span>
      <span className="font-heading text-[1.875rem] leading-none font-medium tracking-tight">
        Volare
      </span>
    </span>
  );
}

export function InstitutionalHeader({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("border-b bg-background", className)}>
      <div className="volare-container flex min-h-20 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Instituto Volare, início"
          className="rounded-sm"
        >
          <VolareBrand />
        </Link>
        {children}
      </div>
    </header>
  );
}
