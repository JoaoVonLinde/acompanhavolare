"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { adminOverview, getAdminModule } from "./admin-navigation";

export function AdminBreadcrumb() {
  const pathname = usePathname();
  const currentPage = getAdminModule(pathname) ?? adminOverview;
  const isPatientProfile =
    currentPage.path === "/admin/pacientes" &&
    pathname.startsWith(currentPage.path + "/");

  return (
    <Breadcrumb aria-label="Localização na administração" className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-2 text-xs sm:text-sm">
        <BreadcrumbItem className="hidden sm:inline-flex">
          {pathname === adminOverview.path ? (
            <span>Administração</span>
          ) : (
            <BreadcrumbLink render={<Link href="/admin" />}>
              Administração
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>
        <BreadcrumbSeparator className="hidden sm:block" />
        <BreadcrumbItem className="min-w-0">
          {isPatientProfile ? (
            <BreadcrumbLink render={<Link href={currentPage.path} />}>
              {currentPage.label}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbPage className="truncate font-semibold">
              {currentPage.label}
            </BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {isPatientProfile && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Perfil do paciente</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
