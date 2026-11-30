import Link from "next/link";
import { ArrowLeft, CircleCheck } from "lucide-react";
import { VolareBrand } from "@/components/shared/volare-brand";
import { buttonVariants } from "@/components/ui/button";
import { demoAccounts } from "@/mocks/auth";
import type { DemoRole } from "@/types/auth";

export function DemoProfilePage({ role }: { role: DemoRole }) {
  const profile = demoAccounts[role];
  return (
    <div className="volare-container flex min-h-svh max-w-xl flex-col py-8 sm:py-12">
      <header>
        <VolareBrand className="text-navy" />
      </header>
      <main
        id="conteudo"
        tabIndex={-1}
        className="grid flex-1 content-center py-12"
      >
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-sage-deep">
          <CircleCheck aria-hidden className="size-[18px]" strokeWidth={1.75} />
          Perfil demonstrativo
        </div>
        <h1 className="font-heading text-display">{profile.label}</h1>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
          Você está na página temporária deste perfil do Diário Terapêutico
          Digital.
        </p>
        <Link
          href="/login"
          className={buttonVariants({ size: "lg", className: "mt-7 w-fit" })}
        >
          <ArrowLeft aria-hidden strokeWidth={1.75} /> Voltar ao login
        </Link>
      </main>
    </div>
  );
}
