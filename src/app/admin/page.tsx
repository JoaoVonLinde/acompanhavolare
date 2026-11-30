import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { RecentActivities } from "@/features/dashboard/components/recent-activities";
import { RecentPatients } from "@/features/dashboard/components/recent-patients";

export const metadata = { title: "Visão geral" };

export default function AdminPage() {
  return (
    <div className="space-y-5">
      <DashboardOverview />
      <QuickActions />
      <div className="grid min-w-0 items-start gap-5 sm:gap-6 min-[1400px]:grid-cols-[minmax(0,1fr)_minmax(16.5rem,0.34fr)]">
        <RecentPatients />
        <RecentActivities />
      </div>
    </div>
  );
}
