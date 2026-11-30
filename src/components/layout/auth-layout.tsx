import type { ReactNode } from "react";
import { FadeIn } from "@/components/animations";
import { VolareBrand } from "@/components/shared/volare-brand";

export function AuthLayout({
  children,
  visual,
}: {
  children: ReactNode;
  visual: ReactNode;
}) {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[46fr_54fr]">
      <div className="mx-auto grid w-full max-w-[36rem] grid-rows-[auto_1fr_auto] [--gutter:1rem] compact:[--gutter:1.25rem] phone:[--gutter:1.5rem] sm:[--gutter:2.5rem]">
        <header className="px-[max(var(--gutter),env(safe-area-inset-left))] pr-[max(var(--gutter),env(safe-area-inset-right))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:pt-9 lg:pt-10 xl:pt-12">
          <FadeIn className="mx-auto w-full max-w-[25rem]">
            <VolareBrand className="text-navy" />
          </FadeIn>
        </header>
        <main
          id="conteudo"
          tabIndex={-1}
          className="grid min-w-0 items-center px-[max(var(--gutter),env(safe-area-inset-left))] pr-[max(var(--gutter),env(safe-area-inset-right))] py-8 sm:py-10"
        >
          <div className="mx-auto w-full max-w-[25rem]">{children}</div>
        </main>
        <footer className="px-[max(var(--gutter),env(safe-area-inset-left))] pr-[max(var(--gutter),env(safe-area-inset-right))] pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-8">
          <p className="mx-auto flex w-full max-w-[25rem] items-center gap-2 border-t pt-4 text-xs font-medium text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-sage-deep" />
            Demonstração conceitual
          </p>
        </footer>
      </div>
      {visual}
    </div>
  );
}
