import { adminModules } from "@/components/layout/admin/admin-navigation";
import { ConceptModulePage } from "@/components/layout/admin/concept-module-page";

export const metadata = { title: adminModules.configuracoes.label };

export default function Page() {
  return <ConceptModulePage moduleKey="configuracoes" />;
}
