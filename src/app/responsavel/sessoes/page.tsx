import { TherapyFeed } from "@/features/guardians/components/feed/therapy-feed";

export const metadata = { title: "Sessões" };

export default function Page() {
  return <TherapyFeed page="sessions" />;
}
