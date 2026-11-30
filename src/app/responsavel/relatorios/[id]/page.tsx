import { Suspense } from "react";
import { GuardianReportDetail } from "@/features/guardians/components/guardian-pages";

export const metadata = { title: "Relatório terapêutico" };

export default function Page({
  params,
}: PageProps<"/responsavel/relatorios/[id]">) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-muted-foreground">
          Abrindo registro…
        </p>
      }
    >
      {params.then(({ id }) => (
        <GuardianReportDetail id={id} />
      ))}
    </Suspense>
  );
}
