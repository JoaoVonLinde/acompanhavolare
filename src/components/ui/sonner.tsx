"use client";

import type { CSSProperties } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      richColors
      containerAriaLabel="Notificações"
      icons={{
        success: <CircleCheck className="size-4" />,
        info: <Info className="size-4" />,
        warning: <TriangleAlert className="size-4" />,
        error: <CircleX className="size-4" />,
      }}
      style={{
        "--normal-bg": "var(--surface)",
        "--normal-text": "var(--foreground)",
        "--normal-border": "var(--border)",
        "--border-radius": "var(--radius-lg, 0.5rem)",
        "--success-bg": "var(--success-surface)",
        "--success-text": "var(--success)",
        "--success-border": "var(--border)",
        "--info-bg": "var(--information-surface)",
        "--info-text": "var(--information)",
        "--info-border": "var(--border)",
        "--warning-bg": "var(--warning-surface)",
        "--warning-text": "var(--warning)",
        "--warning-border": "var(--border)",
        "--error-bg": "var(--error-surface)",
        "--error-text": "var(--error)",
        "--error-border": "var(--border)",
      } as CSSProperties}
      toastOptions={{ closeButtonAriaLabel: "Fechar notificação", classNames: { toast: "font-sans shadow-float!" } }}
      {...props}
    />
  );
}
