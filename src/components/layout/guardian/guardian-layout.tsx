"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { GuardianProvider } from "@/features/guardians/hooks/use-guardian";
import { GuardianHeader } from "./guardian-header";
import { GuardianNavigation } from "./guardian-navigation";

function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  return (
    <motion.div
      key={pathname}
      initial={reduced ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
    >
      {children}
    </motion.div>
  );
}

export function GuardianLayout({ children }: { children: React.ReactNode }) {
  return (
    <GuardianProvider>
      <div className="min-h-svh">
        <GuardianHeader />
        <main
          id="conteudo"
          tabIndex={-1}
          className="volare-container max-w-7xl pt-5 pb-10 sm:pt-8 lg:pt-9"
        >
          <Suspense
            fallback={
              <p role="status" className="text-sm text-muted-foreground">
                Abrindo página…
              </p>
            }
          >
            <PageTransition>{children}</PageTransition>
          </Suspense>
        </main>
        <footer className="volare-container max-w-7xl pb-[calc(5.25rem+env(safe-area-inset-bottom))] lg:pb-8">
          <p className="border-t border-sand pt-4 text-xs leading-relaxed text-muted-foreground">
            Diário Terapêutico Digital · Demonstração com dados e imagens
            fictícios
          </p>
        </footer>
        <GuardianNavigation placement="mobile" />
      </div>
    </GuardianProvider>
  );
}
