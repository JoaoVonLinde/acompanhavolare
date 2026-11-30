import { AdminLayout } from "@/components/layout/admin/admin-layout";

export default function Layout({ children }: LayoutProps<"/admin">) {
  return <AdminLayout>{children}</AdminLayout>;
}
