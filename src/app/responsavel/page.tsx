import { DemoProfilePage } from "@/features/auth/components/demo-profile-page";

export const metadata = { title: "Responsável" };

export default function GuardianPage() {
  return <DemoProfilePage role="responsavel" />;
}
