import { GuardianGallery } from "@/features/guardians/components/guardian-pages";

export const metadata = { title: "Fotografias" };

export default function Page() {
  return <GuardianGallery kind="photos" />;
}
