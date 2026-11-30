import { GuardianGallery } from "@/features/guardians/components/guardian-pages";

export const metadata = { title: "Vídeos" };

export default function Page() {
  return <GuardianGallery kind="videos" />;
}
