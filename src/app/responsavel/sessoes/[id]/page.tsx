import { Suspense } from "react";
import { TherapySessionPage } from "@/features/guardians/components/feed/therapy-feed";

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
        <TherapySessionPage id={id} />
      ))}
    </Suspense>
  );
}
