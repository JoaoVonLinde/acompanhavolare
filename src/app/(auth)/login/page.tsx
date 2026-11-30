import type { Metadata, Viewport } from "next";
import { AuthLayout } from "@/components/layout/auth-layout";
import { AuthVisualPanel } from "@/features/auth/components/auth-visual-panel";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: { absolute: "Diário Terapêutico Digital | Instituto Volare" },
  description:
    "Plataforma de acompanhamento fisioterapêutico infantil do Instituto Volare.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function LoginPage() {
  return (
    <AuthLayout visual={<AuthVisualPanel />}>
      <LoginForm />
    </AuthLayout>
  );
}
