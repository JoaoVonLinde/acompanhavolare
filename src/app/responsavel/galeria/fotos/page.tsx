import { TherapyFeed } from "@/features/guardians/components/feed/therapy-feed";

export const metadata = { title: "Fotografias" };

export default function Page() {
  return <TherapyFeed page="gallery" initial="photo" />;
}
