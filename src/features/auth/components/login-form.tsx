"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ContentTransition,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { FormField } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoAccounts } from "@/mocks/auth";
import type { DemoRole } from "@/types/auth";
import {
  authenticateDemo,
  readRememberedEmail,
  rememberDemoEmail,
  startDemoSession,
} from "../lib/mock-auth";
import { loginSchema, type LoginValues } from "../schemas/login.schema";
import { DemoAccessDialog } from "./demo-access-dialog";
import { PasswordInput } from "./password-input";
import { RecoveryDialog } from "./recovery-dialog";

const fieldStyle =
  "h-12 pl-11 transition-[color,box-shadow,border-color] duration-(--time-micro)";

export function LoginForm() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase, setPhase] = useState<"idle" | "loading" | "success">("idle");
  const [demoRole, setDemoRole] = useState<DemoRole>();
  const busy = phase !== "idle";
  const {
    register,
    control,
    handleSubmit,
    getFieldState,
    setValue,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  useEffect(() => {
    const email = readRememberedEmail();
    if (email && !getFieldState("email").isDirty) {
      setValue("email", email);
      setValue("remember", true);
    }
    return () => {
      if (timer.current !== null) {
        clearTimeout(timer.current);
        timer.current = null;
      }
    };
  }, [getFieldState, setValue]);

  function startAccess(
    resolveRole: () => DemoRole | undefined,
    selectedRole?: DemoRole,
  ) {
    if (timer.current !== null) return;
    setDemoRole(selectedRole);
    setPhase("loading");

    timer.current = setTimeout(() => {
      const role = resolveRole();
      if (!role) {
        timer.current = null;
        setPhase("idle");
        setError(
          "password",
          {
            type: "credentials",
            message:
              "E-mail ou senha incorretos. Confira os dados de demonstração.",
          },
          { shouldFocus: true },
        );
        return;
      }

      setPhase("success");
      const account = demoAccounts[role];
      timer.current = setTimeout(() => {
        startDemoSession(role);
        toast.success("Acesso demonstrativo iniciado", {
          description: `Perfil: ${account.label}.`,
          className:
            role === "responsavel"
              ? "mb-[calc(4rem+env(safe-area-inset-bottom))] lg:mb-0"
              : undefined,
        });
        router.push(account.path);
      }, 250);
    }, 400);
  }

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(({ email, password, remember }) => {
      startAccess(() => {
        const role = authenticateDemo(email, password);
        if (role) rememberDemoEmail(remember ? role : undefined);
        return role;
      });
    })(event);
  }

  return (
    <section aria-labelledby="login-title">
      <FadeIn>
        <span
          aria-hidden
          className="mb-4 block h-0.5 w-9 rounded-full bg-sage-deep"
        />
        <h1
          id="login-title"
          className="font-heading text-[clamp(1.875rem,7.6vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.045em]"
        >
          Bem-vindo de volta.
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Acesse seu Diário Terapêutico Digital.
        </p>
      </FadeIn>

      <form noValidate className="mt-7 sm:mt-8" onSubmit={submitLogin}>
        <StaggerContainer className="grid gap-4">
          <StaggerItem>
            <FormField
              id="login-email"
              label="E-mail"
              error={errors.email?.message}
            >
              <div className="relative">
                <Mail
                  aria-hidden
                  strokeWidth={1.75}
                  className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-[18px] text-muted-foreground"
                />
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="Digite seu e-mail"
                  readOnly={busy}
                  aria-invalid={!!errors.email}
                  aria-describedby={
                    errors.email ? "login-email-error" : undefined
                  }
                  className={fieldStyle}
                  {...register("email")}
                />
              </div>
            </FormField>
          </StaggerItem>
          <StaggerItem>
            <FormField
              id="login-password"
              label="Senha"
              error={errors.password?.message}
            >
              <PasswordInput
                id="login-password"
                placeholder="Digite sua senha"
                readOnly={busy}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? "login-password-error" : undefined
                }
                className={`${fieldStyle} pr-12`}
                {...register("password")}
              />
            </FormField>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
              <Controller
                name="remember"
                control={control}
                render={({ field }) => (
                  <Label className="min-h-11 w-fit cursor-pointer gap-2.5 text-[0.8125rem] compact:text-sm">
                    <Checkbox
                      name={field.name}
                      checked={field.value}
                      onBlur={field.onBlur}
                      disabled={busy}
                      onCheckedChange={(checked) => {
                        field.onChange(checked);
                        if (!checked) rememberDemoEmail();
                      }}
                    />
                    Lembrar acesso
                  </Label>
                )}
              />
              <RecoveryDialog disabled={busy} />
            </div>
          </StaggerItem>
          <StaggerItem>
            <Button
              type="submit"
              size="lg"
              disabled={busy}
              data-success={phase === "success" && !demoRole ? "" : undefined}
              className="h-12 w-full shadow-raised disabled:data-success:bg-success-surface disabled:data-success:text-success"
            >
              <ContentTransition
                key={demoRole ? "idle" : phase}
                className="flex items-center gap-2.5"
              >
                {demoRole || phase === "idle" ? (
                  <>
                    Acessar plataforma{" "}
                    <ArrowRight aria-hidden strokeWidth={1.75} />
                  </>
                ) : phase === "loading" ? (
                  <>
                    <LoaderCircle
                      aria-hidden
                      className="motion-safe:animate-spin"
                    />{" "}
                    Acessando…
                  </>
                ) : (
                  <>
                    <CircleCheck aria-hidden /> Acesso confirmado
                  </>
                )}
              </ContentTransition>
            </Button>
          </StaggerItem>
        </StaggerContainer>
      </form>

      <p role="status" className="sr-only">
        {!demoRole &&
          phase === "loading" &&
          "Validando credenciais demonstrativas."}
        {!demoRole && phase === "success" && "Acesso demonstrativo confirmado."}
      </p>

      <FadeIn className="mt-5">
        <DemoAccessDialog
          disabled={busy}
          activeRole={demoRole}
          complete={phase === "success"}
          onSelect={(role) => startAccess(() => role, role)}
        />
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">
            Precisa de ajuda?
          </span>{" "}
          Entre em contato com a clínica.
        </p>
      </FadeIn>
    </section>
  );
}
