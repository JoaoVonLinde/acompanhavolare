"use client";

import { useRouter } from "next/navigation";
import { ChevronsUpDown, LogOut, RefreshCw, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  clearDemoSession,
  startDemoSession,
} from "@/features/auth/lib/mock-auth";
import { demoAccounts, demoAdministrator } from "@/mocks/auth";
import type { DemoRole } from "@/types/auth";

const otherRoles = ["profissional", "responsavel"] as const;

export function UserMenu({ placement }: { placement: "sidebar" | "header" }) {
  const router = useRouter();
  const { setOpenMobile, state, isMobile } = useSidebar();
  const sidebar = placement === "sidebar";
  const collapsed = sidebar && state === "collapsed" && !isMobile;
  const { name, initials, role } = demoAdministrator;

  function switchProfile(profile: DemoRole) {
    startDemoSession(profile);
    setOpenMobile(false);
    router.push(demoAccounts[profile].path);
    toast.success("Perfil de demonstração alternado", {
      description: demoAccounts[profile].demoLabel,
    });
  }

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  aria-label={`Menu do perfil de ${name}`}
                  className={
                    sidebar
                      ? "h-auto min-h-12 w-full justify-start gap-2.5 px-2 text-left text-white hover:bg-white/10 hover:text-white focus-visible:ring-sage/70 aria-expanded:bg-white/10 aria-expanded:text-white group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
                      : "size-9 px-0 sm:h-9 sm:w-auto sm:gap-1.5 sm:px-1"
                  }
                />
              }
            />
          }
        >
          <Avatar className="size-8">
            <AvatarFallback className="bg-sage-soft text-[0.6875rem] font-bold text-sage-deep">
              {initials}
            </AvatarFallback>
          </Avatar>
          {sidebar && (
            <span className="min-w-0 flex-1 group-data-[collapsible=icon]:sr-only">
              <span className="block truncate text-[0.8125rem]">{name}</span>
              <span className="mt-0.5 block truncate text-xs font-normal text-white/75">
                {role}
              </span>
            </span>
          )}
          <ChevronsUpDown
            aria-hidden
            strokeWidth={1.75}
            className={
              sidebar
                ? "size-3.5 text-white/65 group-data-[collapsible=icon]:hidden"
                : "hidden size-3.5 text-muted-foreground sm:block"
            }
          />
        </TooltipTrigger>
        {(!sidebar || collapsed) && <TooltipContent>{name}</TooltipContent>}
      </Tooltip>
      <DropdownMenuContent
        className="min-w-56"
        align={sidebar ? "start" : "end"}
        side={sidebar ? (collapsed ? "right" : "top") : "bottom"}
        sideOffset={8}
      >
        <div className="px-3 py-2">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            setOpenMobile(false);
            router.push("/admin/perfil");
          }}
        >
          <UserRound aria-hidden strokeWidth={1.75} /> Meu perfil
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="px-3">
            <RefreshCw aria-hidden strokeWidth={1.75} /> Alternar perfil de
            demonstração
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="min-w-44">
            {otherRoles.map((profile) => (
              <DropdownMenuItem
                key={profile}
                onClick={() => switchProfile(profile)}
              >
                {demoAccounts[profile].demoLabel}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => {
            clearDemoSession();
            setOpenMobile(false);
            router.replace("/login");
          }}
        >
          <LogOut aria-hidden strokeWidth={1.75} /> Sair da plataforma
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
