import type { Viewport } from "next";
import { GuardianLayout } from "@/components/layout/guardian/guardian-layout";

export const viewport: Viewport = { viewportFit: "cover" };

export default function Layout({ children }: LayoutProps<"/responsavel">) {
  return <GuardianLayout>{children}</GuardianLayout>;
}
