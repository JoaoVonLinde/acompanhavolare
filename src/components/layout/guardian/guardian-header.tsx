"use client";

import Link from "next/link";
import { VolareBrand } from "@/components/shared/volare-brand";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useGuardian } from "@/features/guardians/hooks/use-guardian";
import {
  guardianPath,
  initials,
} from "@/features/guardians/lib/guardian-content";
import { GuardianNavigation } from "./guardian-navigation";

export function GuardianHeader() {
  const { guardian } = useGuardian();
  return (
    <header className="border-b border-sand/70 bg-surface pt-[env(safe-area-inset-top)]">
      <div className="volare-container flex min-h-16 max-w-7xl items-center justify-between gap-3 lg:min-h-20">
        <Link
          href={guardianPath}
          className="flex min-h-11 items-center gap-3 rounded-lg sm:gap-4"
        >
          <VolareBrand className="text-navy" />
          <span className="border-l border-sand pl-3 text-[10px] leading-3.5 font-semibold text-muted-foreground sm:pl-4 sm:text-xs">
            Diário Terapêutico
            <br />
            Digital
          </span>
          <span className="sr-only">Página inicial dos responsáveis</span>
        </Link>
        <GuardianNavigation placement="desktop" />
        <Link
          href={`${guardianPath}/perfil`}
          className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full lg:pr-2"
        >
          <Avatar aria-hidden className="size-9">
            <AvatarFallback className="bg-sage-soft text-xs font-bold text-sage-deep">
              {initials(guardian.name)}
            </AvatarFallback>
          </Avatar>
          <span className="sr-only text-sm font-semibold lg:not-sr-only">
            {guardian.name}
          </span>
          <span className="sr-only">Meu perfil</span>
        </Link>
      </div>
    </header>
  );
}
