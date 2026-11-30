"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { ContentTransition } from "@/components/animations";
import { IconButton } from "@/components/shared/primitives";
import { Input } from "@/components/ui/input";

export function PasswordInput({
  className,
  disabled,
  ...props
}: ComponentProps<typeof Input>) {
  const [visible, setVisible] = useState(false);
  const VisibilityIcon = visible ? EyeOff : Eye;

  return (
    <div className="relative">
      <LockKeyhole
        aria-hidden
        strokeWidth={1.75}
        className="pointer-events-none absolute inset-y-0 left-3.5 my-auto size-[18px] text-muted-foreground"
      />
      <Input
        {...props}
        type={visible ? "text" : "password"}
        autoComplete="current-password"
        disabled={disabled}
        className={className}
      />
      <IconButton
        label={visible ? "Ocultar senha" : "Mostrar senha"}
        aria-controls={props.id}
        disabled={disabled}
        className="absolute inset-y-0 right-0.5 my-auto size-11 text-muted-foreground hover:bg-sand-soft"
        onClick={() => setVisible((current) => !current)}
      >
        <ContentTransition key={String(visible)} className="grid">
          <VisibilityIcon
            aria-hidden
            className="size-[18px]"
            strokeWidth={1.75}
          />
        </ContentTransition>
      </IconButton>
    </div>
  );
}
