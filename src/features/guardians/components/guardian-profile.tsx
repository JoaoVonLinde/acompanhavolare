"use client";

import { useRouter } from "next/navigation";
import { LogOut, RefreshCw, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  clearDemoSession,
  startDemoSession,
} from "@/features/auth/lib/mock-auth";
import { demoAccounts } from "@/mocks/auth";
import { resetGuardianSelection, useGuardian } from "../hooks/use-guardian";
import { initials } from "../lib/guardian-content";
import { EmptyNotice, PageHeading } from "./guardian-ui";
import { PatientSelector } from "./patient-selector";

const otherRoles = ["admin", "profissional"] as const;

export function GuardianProfile() {
  const router = useRouter();
  const { guardian, patient } = useGuardian();

  return (
    <>
      <PageHeading
        title="Meu perfil"
        description="Gerencie o perfil usado para explorar a demonstração."
      />
      <div className="max-w-2xl space-y-5">
        <section
          aria-label="Conta demonstrativa"
          className="space-y-5 rounded-[1.4rem] border border-sand bg-surface p-5 sm:p-7"
        >
          <div className="flex items-center gap-4">
            <Avatar className="size-14">
              <AvatarFallback className="bg-sage-soft font-heading text-xl text-sage-deep">
                {initials(guardian.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-heading text-2xl font-medium text-navy">
                {guardian.name}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Pais e responsáveis · Conta demonstrativa
              </p>
            </div>
          </div>
          <div className="border-t pt-4">
            {patient ? (
              <PatientSelector />
            ) : (
              <EmptyNotice
                icon={UserRound}
                title="Nenhum paciente vinculado."
                description="Os pacientes vinculados à conta aparecerão aqui."
              />
            )}
          </div>
        </section>
        <section
          aria-labelledby="alternar-perfil"
          className="rounded-[1.4rem] border border-sand bg-surface p-5 sm:p-7"
        >
          <h2
            id="alternar-perfil"
            className="mb-3 font-heading text-xl font-medium text-navy"
          >
            Alternar perfil de demonstração
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherRoles.map((role) => (
              <Button
                key={role}
                variant="secondary"
                size="lg"
                className="rounded-full"
                onClick={() => {
                  startDemoSession(role);
                  router.push(demoAccounts[role].path);
                  toast.success("Perfil de demonstração alternado");
                }}
              >
                <RefreshCw aria-hidden className="size-4" />{" "}
                {demoAccounts[role].demoLabel}
              </Button>
            ))}
          </div>
        </section>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full border-sand"
          onClick={() => {
            resetGuardianSelection();
            clearDemoSession();
            router.replace("/login");
          }}
        >
          <LogOut aria-hidden className="size-4" /> Sair da plataforma
        </Button>
      </div>
    </>
  );
}
