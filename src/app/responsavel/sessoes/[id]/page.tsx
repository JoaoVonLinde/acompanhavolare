import { Suspense } from "react";
import { SessionDetails } from "@/features/guardians/components/sessions/session-details";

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
        <SessionDetails id={id} />
      ))}
    </Suspense>
  );
}
