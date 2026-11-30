"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  FileText,
  House,
  Images,
  UserRound,
} from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { guardianPath } from "@/features/guardians/lib/guardian-content";

const items = [
  { label: "Início", path: guardianPath, Icon: House },
  { label: "Sessões", path: `${guardianPath}/sessoes`, Icon: ClipboardList },
  { label: "Relatórios", path: `${guardianPath}/relatorios`, Icon: FileText },
  { label: "Galeria", path: `${guardianPath}/galeria`, Icon: Images },
  { label: "Perfil", path: `${guardianPath}/perfil`, Icon: UserRound },
];

type Placement = "mobile" | "desktop";

export function GuardianNavigation({ placement }: { placement: Placement }) {
  return (
    <Suspense fallback={<NavigationLinks placement={placement} />}>
      <CurrentNavigation placement={placement} />
    </Suspense>
  );
}

function CurrentNavigation({ placement }: { placement: Placement }) {
  return <NavigationLinks placement={placement} pathname={usePathname()} />;
}

function NavigationLinks({
  placement,
  pathname = "",
}: {
  placement: Placement;
  pathname?: string;
}) {
  const reduced = useReducedMotion();
  const mobile = placement === "mobile";
  return (
    <nav
      aria-label="Navegação dos responsáveis"
      className={
        mobile
          ? "fixed inset-x-0 bottom-0 z-30 border-t border-sand/80 bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
          : "hidden lg:block"
      }
    >
      <LayoutGroup id={placement}>
        <ul
          className={
            mobile
              ? "mx-auto grid max-w-lg grid-cols-5 px-1"
              : "flex items-center gap-1 xl:gap-2"
          }
        >
          {items.map(({ label, path, Icon }) => {
            const active =
              path === guardianPath
                ? pathname === path || pathname.startsWith(`${path}/paciente/`)
                : pathname === path || pathname.startsWith(`${path}/`);
            return (
              <li
                key={path}
                className={cn(!mobile && label === "Perfil" && "hidden")}
              >
                <Link
                  href={path}
                  aria-current={
                    pathname === path ? "page" : active ? "location" : undefined
                  }
                  className={cn(
                    "relative flex items-center justify-center rounded-xl font-semibold transition-colors active:scale-[0.97] motion-reduce:transform-none",
                    mobile
                      ? "min-h-[62px] flex-col gap-0.5 py-1 text-[10px] compact:text-[11px]"
                      : "min-h-11 gap-2 px-3.5 text-sm",
                    active
                      ? "text-navy"
                      : "text-muted-foreground hover:text-navy",
                  )}
                >
                  {active && (
                    <motion.span
                      aria-hidden
                      layoutId={reduced ? undefined : "active"}
                      transition={{ duration: reduced ? 0 : 0.2 }}
                      className={
                        mobile
                          ? "absolute top-1.5 h-7 w-11 rounded-full bg-sage-soft"
                          : "absolute inset-0 rounded-full bg-sage-soft"
                      }
                    />
                  )}
                  <Icon
                    aria-hidden
                    strokeWidth={active ? 2 : 1.65}
                    className={cn("relative", mobile ? "size-5" : "size-4")}
                  />
                  <span className="relative">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
