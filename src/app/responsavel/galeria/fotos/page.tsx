import { GalleryPage } from "@/features/guardians/components/gallery/gallery-page";

export const metadata = { title: "Fotografias" };

export default function Page() {
  return <GalleryPage initial="photo" />;
}
