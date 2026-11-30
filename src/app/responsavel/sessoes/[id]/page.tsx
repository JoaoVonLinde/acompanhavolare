import { Suspense } from "react";
import { GuardianSessionDetail } from "@/features/guardians/components/guardian-pages";

export const metadata = { title: "Sessão terapêutica" };

export default function Page({
  params,
}: PageProps<"/responsavel/sessoes/[id]">) {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-muted-foreground">
          Abrindo registro…
        </p>
      }
    >
      {params.then(({ id }) => (
        <GuardianSessionDetail id={id} />
      ))}
    </Suspense>
  );
}
