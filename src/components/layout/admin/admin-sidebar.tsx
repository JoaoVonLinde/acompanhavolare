"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { VolareBrand } from "@/components/shared/volare-brand";
import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { adminNavigation } from "./admin-navigation";
import { UserMenu } from "./user-menu";

export function AdminSidebar() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const reducedMotion = useReducedMotion();

  return (
    <Sidebar
      collapsible="icon"
      id="admin-sidebar"
      mobileClassName="max-w-[calc(100%-2rem)] [--sidebar:var(--navy)] [--sidebar-accent:color-mix(in_srgb,var(--white)_10%,var(--navy))] [--sidebar-accent-foreground:var(--white)] [--sidebar-foreground:var(--white)] [--sidebar-ring:var(--sage)]"
    >
      <SidebarHeader className="relative shrink-0 px-5 pt-6 pb-0 group-data-[collapsible=icon]:px-3">
        <Link
          href="/admin"
          onClick={() => setOpenMobile(false)}
          aria-label="Instituto Volare, visão geral"
          className="flex min-h-12 w-fit items-center rounded-md focus-visible:outline-sage group-data-[collapsible=icon]:mx-auto"
        >
          <VolareBrand className="group-data-[collapsible=icon]:hidden" />
          <span
            aria-hidden
            className="hidden size-10 place-items-center rounded-lg border border-white/20 font-heading text-2xl group-data-[collapsible=icon]:grid"
          >
            V
          </span>
        </Link>
        {isMobile && (
          <Tooltip>
            <TooltipTrigger
              render={
                <SheetClose
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Fechar menu administrativo"
                      className="absolute top-6 right-3 text-white/85 hover:bg-white/10 hover:text-white focus-visible:ring-sage/70"
                    />
                  }
                />
              }
            >
              <X aria-hidden strokeWidth={1.75} />
            </TooltipTrigger>
            <TooltipContent>Fechar menu administrativo</TooltipContent>
          </Tooltip>
        )}
        <p className="mt-0.5 truncate text-xs font-medium text-white/75 group-data-[collapsible=icon]:hidden">
          Diário Terapêutico Digital
        </p>
        <div className="mt-4 border-t border-white/15" />
      </SidebarHeader>

      <SidebarContent className="gap-3 px-3 pt-4 pb-3">
        <nav
          aria-label="Navegação administrativa"
          className="flex flex-col gap-4"
        >
          <LayoutGroup>
            {adminNavigation.map((group) => (
              <SidebarGroup key={group.label} className="p-0">
                <SidebarGroupLabel className="mb-1 h-6 px-2.5 text-[0.6875rem] font-bold tracking-[0.12em] text-white/70 uppercase group-data-[collapsible=icon]:sr-only">
                  {group.label}
                </SidebarGroupLabel>
                <SidebarMenu className="gap-1">
                  {group.items.map(({ path, label, Icon }) => {
                    const active =
                      path === "/admin"
                        ? pathname === path
                        : pathname === path || pathname.startsWith(path + "/");
                    return (
                      <SidebarMenuItem key={path}>
                        <SidebarMenuButton
                          render={
                            <Link
                              href={path}
                              aria-current={active ? "page" : undefined}
                              aria-label={label}
                              onClick={() => setOpenMobile(false)}
                            />
                          }
                          isActive={active}
                          tooltip={label}
                          className={cn(
                            "relative h-10 gap-2.5 rounded-lg px-2.5 text-[0.8125rem] font-medium text-white/90 duration-(--time-hover) group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! [&_svg]:size-[17px]",
                            active &&
                              "data-active:bg-white/12 data-active:text-white",
                          )}
                        >
                          {active && (
                            <motion.span
                              aria-hidden
                              layoutId={
                                reducedMotion ? undefined : "admin-active-route"
                              }
                              transition={{ duration: 0.2 }}
                              className="absolute inset-y-2.5 left-0 w-0.5 rounded-full bg-sage"
                            />
                          )}
                          <Icon
                            aria-hidden
                            strokeWidth={1.75}
                            className={active ? "text-sage" : "text-white/75"}
                          />
                          <span className="group-data-[collapsible=icon]:sr-only">
                            {label}
                          </span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </LayoutGroup>
        </nav>
      </SidebarContent>

      <SidebarFooter className="shrink-0 gap-2 px-3 pt-0 pb-3">
        <p className="flex items-center gap-2 border-b border-white/15 px-2.5 pb-3 text-xs text-white/75 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <span
            aria-hidden
            className="size-1.5 shrink-0 rounded-full bg-sage"
          />
          <span className="group-data-[collapsible=icon]:sr-only">
            Protótipo demonstrativo
          </span>
        </p>
        <UserMenu placement="sidebar" />
      </SidebarFooter>
    </Sidebar>
  );
}
