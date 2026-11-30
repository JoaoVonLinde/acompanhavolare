"use client";

import { useEffect, useState } from "react";
import { List } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { groups, sectionNumbers, sections } from "./sections";

function SectionLinks({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const [active, setActive] = useState("identidade");
  useEffect(() => {
    const update = () => {
      const id = window.location.hash.slice(1);
      if (sections.some(([section]) => section === id)) setActive(id);
      else setActive("identidade");
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <nav aria-label="Seções do Design System">
      {groups.map(({ title, sections }) => (
        <SidebarGroup key={title} className="px-3">
          <SidebarGroupLabel className="px-2 text-xs font-bold text-muted-foreground">
            {title}
          </SidebarGroupLabel>
          <SidebarMenu>
            {sections.map(([id, title]) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  isActive={active === id}
                  className="h-auto min-h-10 gap-3 px-2 py-2 text-sm data-active:font-bold lg:min-h-8 lg:text-[0.8125rem]"
                  render={
                    <a
                      href={`#${id}`}
                      aria-current={active === id ? "location" : undefined}
                      onClick={() => onNavigate?.(id)}
                    />
                  }
                >
                  <span
                    aria-hidden
                    className="min-w-[2ch] shrink-0 text-[0.6875rem] font-semibold text-muted-foreground tabular-nums"
                  >
                    {sectionNumbers[id]}
                  </span>
                  {title}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </nav>
  );
}

export function DesktopIndex() {
  return (
    <aside className="sticky top-4 hidden max-h-[calc(100dvh-2rem)] self-start overflow-auto rounded-xl border lg:block">
      <SidebarProvider className="min-h-0" defaultOpen>
        <Sidebar collapsible="none" className="w-full py-2">
          <SidebarContent>
            <SectionLinks />
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </aside>
  );
}

export function MobileIndex() {
  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState<string>();
  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen && destination) {
          const section = document.getElementById(destination);
          section?.scrollIntoView();
          section?.focus({ preventScroll: true });
          setDestination(undefined);
        }
      }}
    >
      <SheetTrigger render={<Button variant="outline" className="lg:hidden" />}>
        <List aria-hidden /> Seções
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(20rem,90vw)] bg-sidebar">
        <SheetHeader>
          <SheetTitle>Seções</SheetTitle>
          <SheetDescription>Design System Volare</SheetDescription>
        </SheetHeader>
        <SectionLinks
          onNavigate={(id) => {
            setDestination(id);
            setOpen(false);
          }}
        />
      </SheetContent>
    </Sheet>
  );
}
