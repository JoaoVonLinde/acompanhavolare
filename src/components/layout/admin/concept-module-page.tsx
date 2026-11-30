import Link from "next/link";
import { SlideIn } from "@/components/animations";
import { buttonVariants } from "@/components/ui/button";
import { adminModules } from "./admin-navigation";

export function ConceptModulePage({
  moduleKey,
}: {
  moduleKey: keyof typeof adminModules;
}) {
  const { Icon, label, description } = adminModules[moduleKey];

  return (
    <SlideIn>
      <section
        className="max-w-3xl rounded-xl border border-border/75 bg-surface p-6 sm:p-9"
        aria-labelledby="module-title"
      >
        <span className="mb-6 grid size-12 place-items-center rounded-lg bg-sage-soft text-sage-deep">
          <Icon aria-hidden className="size-6" strokeWidth={1.75} />
        </span>
        <p className="mb-2 text-xs font-bold tracking-[0.15em] text-sage-deep uppercase">
          Módulo conceitual
        </p>
        <h1 id="module-title" className="font-heading text-editorial">
          {label}
        </h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
          {description}
        </p>
        <Link
          href="/admin"
          className={buttonVariants({
            variant: "outline",
            className: "mt-7 border-border",
          })}
        >
          Voltar à visão geral
        </Link>
      </section>
    </SlideIn>
  );
}
