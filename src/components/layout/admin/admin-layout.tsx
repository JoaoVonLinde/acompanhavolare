"use client";

import {
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AdminHeader } from "./admin-header";
import { AdminSidebar } from "./admin-sidebar";

const tabletQuery = "(768px <= width < 1024px)";

function subscribeToTablet(onChange: () => void) {
  const media = window.matchMedia(tabletQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const isTablet = useSyncExternalStore(
    subscribeToTablet,
    () => window.matchMedia(tabletQuery).matches,
    () => false,
  );
  const [sidebarPreference, setSidebarPreference] = useState<boolean>();

  return (
    <SidebarProvider
      open={sidebarPreference ?? !isTablet}
      onOpenChange={setSidebarPreference}
      style={
        {
          "--sidebar-width": "15.5rem",
          "--sidebar-width-icon": "4.5rem",
        } as CSSProperties
      }
      className="[--sidebar:var(--navy)] [--sidebar-accent:color-mix(in_srgb,var(--white)_10%,var(--navy))] [--sidebar-accent-foreground:var(--white)] [--sidebar-foreground:var(--white)] [--sidebar-ring:var(--sage)] [&_[data-slot=sidebar-container]]:border-r-0 [&_[data-slot=sidebar-container]]:duration-250 [&_[data-slot=sidebar-gap]]:duration-250"
    >
      <AdminSidebar />
      <div className="min-w-0 flex-1">
        <AdminHeader />
        <main
          id="conteudo"
          tabIndex={-1}
          className="mx-auto max-w-[105rem] px-4 py-5 compact:px-5 sm:px-6 sm:py-6 xl:px-8"
        >
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
