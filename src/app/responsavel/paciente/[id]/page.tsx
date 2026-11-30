import { Suspense } from "react";
import { GuardianPatientDetail } from "@/features/guardians/components/guardian-pages";

export const metadata = { title: "Perfil do paciente" };

export default function Page({
  params,
}: PageProps<"/responsavel/paciente/[id]">) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-muted-foreground">
          Abrindo registro…
        </p>
      }
    >
      {params.then(({ id }) => (
        <GuardianPatientDetail id={id} />
      ))}
    </Suspense>
  );
}
