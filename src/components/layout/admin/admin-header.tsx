"use client";

import { Suspense } from "react";
import { CircleHelp, Menu, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useSidebar } from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AdminBreadcrumb } from "./admin-breadcrumb";
import { GlobalSearch } from "./global-search";
import { UserMenu } from "./user-menu";

export function AdminHeader() {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  const sidebarLabel = isMobile
    ? "Abrir menu administrativo"
    : open
      ? "Recolher navegação lateral"
      : "Expandir navegação lateral";
  const SidebarIcon = isMobile ? Menu : PanelLeft;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-1.5 border-b border-border/75 bg-surface px-3 sm:gap-4 sm:px-6 xl:px-8">
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                aria-label={sidebarLabel}
                aria-expanded={isMobile ? openMobile : open}
                className="size-9 shrink-0 text-muted-foreground"
              />
            }
          >
            <SidebarIcon
              aria-hidden
              className="size-[18px]"
              strokeWidth={1.75}
            />
          </TooltipTrigger>
          <TooltipContent>{sidebarLabel}</TooltipContent>
        </Tooltip>
        <span
          aria-hidden
          className="hidden h-5 w-px shrink-0 bg-border/85 sm:block"
        />
        <Suspense>
          <AdminBreadcrumb />
        </Suspense>
      </div>

      <div className="flex shrink-0 items-center gap-0.5 sm:gap-2.5">
        <GlobalSearch />
        <Dialog>
          <Tooltip>
            <TooltipTrigger
              render={
                <DialogTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Ajuda"
                      className="size-9 text-muted-foreground"
                    />
                  }
                />
              }
            >
              <CircleHelp
                aria-hidden
                className="size-[18px]"
                strokeWidth={1.75}
              />
            </TooltipTrigger>
            <TooltipContent>Ajuda</TooltipContent>
          </Tooltip>
          <DialogContent className="gap-5 p-6">
            <DialogHeader className="pr-5">
              <DialogTitle className="text-2xl">
                Ajuda com a demonstração
              </DialogTitle>
              <DialogDescription>
                Explore os módulos pelo menu lateral ou use a busca global para
                encontrar pessoas e páginas de exemplo.
              </DialogDescription>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">
              Abra a busca com <kbd>Ctrl + K</kbd> ou <kbd>⌘ + K</kbd>. Os dados
              deste painel são fictícios.
            </p>
          </DialogContent>
        </Dialog>
        <span aria-hidden className="hidden h-5 w-px bg-border/85 sm:block" />
        <UserMenu placement="header" />
      </div>
    </header>
  );
}
