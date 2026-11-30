import { Suspense } from "react";
import { LoadingState } from "@/components/shared/primitives";
import { PatientsPage } from "@/features/patients/components/patients-page";

export const metadata = { title: "Pacientes" };

async function PatientList({
  searchParams,
}: Pick<PageProps<"/admin/pacientes">, "searchParams">) {
  const { acao, editar } = await searchParams;
  const editId = typeof editar === "string" ? editar : undefined;
  return (
    <PatientsPage
      key={editId ?? (acao === "novo" ? "new" : "list")}
      createOnOpen={acao === "novo"}
      editId={editId}
    />
  );
}

export default function Page({ searchParams }: PageProps<"/admin/pacientes">) {
  return (
    <Suspense fallback={<LoadingState label="Abrindo módulo de pacientes" />}>
      <PatientList searchParams={searchParams} />
    </Suspense>
  );
}
