"use client";

import {
  ArrowRight,
  CircleCheck,
  HeartHandshake,
  LoaderCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { demoAccounts } from "@/mocks/auth";
import type { DemoRole } from "@/types/auth";

const profiles = [
  { role: "admin", Icon: ShieldCheck },
  { role: "profissional", Icon: Stethoscope },
  { role: "responsavel", Icon: HeartHandshake },
] as const;

export function DemoAccessDialog({
  disabled,
  activeRole,
  complete,
  onSelect,
}: {
  disabled: boolean;
  activeRole?: DemoRole;
  complete: boolean;
  onSelect: (role: DemoRole) => void;
}) {
  return (
    <Dialog
      disablePointerDismissal={!!activeRole}
      onOpenChange={(open, details) => {
        if (!open && activeRole) details.cancel();
      }}
    >
      <DialogTrigger
        disabled={disabled}
        render={
          <Button
            type="button"
            variant="outline"
            className="h-11 w-full justify-between border-border bg-transparent px-3.5 hover:bg-secondary"
          />
        }
      >
        Explorar demonstração
        <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto p-5 sm:max-w-lg sm:p-7 [&>[data-slot=dialog-close]]:size-11">
        <DialogHeader className="pr-7">
          <DialogTitle className="text-editorial">
            Explorar demonstração
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            Escolha um perfil para conhecer a plataforma.
          </DialogDescription>
        </DialogHeader>
        <ul className="grid gap-2.5">
          {profiles.map(({ role, Icon }) => {
            const account = demoAccounts[role];
            const selected = activeRole === role;
            return (
              <li key={role}>
                <Button
                  type="button"
                  variant="outline"
                  aria-disabled={activeRole ? true : undefined}
                  onClick={() => {
                    if (!activeRole) onSelect(role);
                  }}
                  className="h-auto min-h-20 w-full justify-start gap-3 border-border p-3 text-left whitespace-normal hover:bg-secondary sm:gap-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                    <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="flex flex-1 flex-col gap-1">
                    <span>{account.demoLabel}</span>
                    <span className="text-xs leading-relaxed font-normal text-muted-foreground">
                      {account.description}
                    </span>
                  </span>
                  {selected ? (
                    complete ? (
                      <CircleCheck
                        aria-hidden
                        className="size-4 text-success"
                      />
                    ) : (
                      <LoaderCircle
                        aria-hidden
                        className="size-4 motion-safe:animate-spin"
                      />
                    )
                  ) : (
                    <ArrowRight
                      aria-hidden
                      className="size-4"
                      strokeWidth={1.75}
                    />
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
        <p role="status" className="sr-only">
          {activeRole &&
            (complete
              ? `Acesso demonstrativo como ${demoAccounts[activeRole].label}.`
              : `Preparando acesso como ${demoAccounts[activeRole].label}.`)}
        </p>
      </DialogContent>
    </Dialog>
  );
}
