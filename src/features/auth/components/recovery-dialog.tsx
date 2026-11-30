"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, KeyRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContentTransition } from "@/components/animations";
import { FormField } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  recoverySchema,
  type RecoveryValues,
} from "@/features/auth/schemas/login.schema";

export function RecoveryDialog({ disabled }: { disabled: boolean }) {
  const [confirmed, setConfirmed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RecoveryValues>({
    resolver: zodResolver(recoverySchema),
    defaultValues: { email: "" },
  });

  useEffect(() => {
    if (confirmed) closeRef.current?.focus();
  }, [confirmed]);

  return (
    <Dialog
      onOpenChangeComplete={(open) => {
        if (!open) {
          setConfirmed(false);
          reset();
        }
      }}
    >
      <DialogTrigger
        disabled={disabled}
        render={
          <Button
            type="button"
            variant="link"
            className="h-11 px-0 text-[0.8125rem] underline decoration-sand-deep/65 underline-offset-4 hover:decoration-primary compact:text-sm"
          />
        }
      >
        Esqueci minha senha
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] gap-6 overflow-y-auto p-5 sm:p-7"
      >
        <DialogHeader>
          <span className="mb-2 grid size-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
            <KeyRound aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <DialogTitle className="text-editorial">
            Recuperar acesso.
          </DialogTitle>
          <DialogDescription className="leading-relaxed">
            Informe seu e-mail para solicitar a recuperação do acesso à
            plataforma.
          </DialogDescription>
        </DialogHeader>
        {confirmed ? (
          <ContentTransition
            role="status"
            className="flex items-start gap-3 rounded-lg bg-success-surface p-4 text-success"
          >
            <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0" />
            <div>
              <p className="font-semibold">
                Solicitação registrada na demonstração.
              </p>
              <p className="mt-1 leading-relaxed">Nenhum e-mail foi enviado.</p>
            </div>
          </ContentTransition>
        ) : (
          <form
            noValidate
            className="grid gap-5"
            onSubmit={(event) => {
              event.stopPropagation();
              void handleSubmit(() => setConfirmed(true))(event);
            }}
          >
            <FormField
              id="recovery-email"
              label="E-mail"
              error={errors.email?.message}
            >
              <Input
                id="recovery-email"
                type="email"
                autoComplete="email"
                placeholder="Digite seu e-mail"
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? "recovery-email-error" : undefined
                }
                {...register("email")}
              />
            </FormField>
            <Button type="submit" size="lg">
              Solicitar recuperação
            </Button>
          </form>
        )}
        <DialogClose
          render={<Button ref={closeRef} size="lg" variant="outline" />}
        >
          Voltar ao login
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
