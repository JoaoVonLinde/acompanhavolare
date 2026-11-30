import { Suspense } from "react";
import { LoadingState } from "@/components/shared/primitives";
import { PatientProfilePlaceholder } from "@/features/patients/components/patient-profile-placeholder";

export const metadata = { title: "Perfil do paciente" };

async function PatientProfile({
  params,
  searchParams,
}: PageProps<"/admin/pacientes/[id]">) {
  const [{ id }, { tab }] = await Promise.all([params, searchParams]);
  return <PatientProfilePlaceholder id={id} history={tab === "historico"} />;
}

export default function Page(props: PageProps<"/admin/pacientes/[id]">) {
  return (
    <Suspense fallback={<LoadingState label="Abrindo cadastro do paciente" />}>
      <PatientProfile {...props} />
    </Suspense>
  );
}
