import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getDashboardOverview } from "@/src/services/dashboard/dashboardService";
import Sidebar from "@/src/components/shared/Sidebar";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getUserSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  let pendingRequestsCount = 0;
  if (session.user.role === "OWNER") {
    try {
      const overview = await getDashboardOverview(session.user.accessToken);
      pendingRequestsCount = overview.metrics.pendingApprovals ?? 0;
    } catch {
      pendingRequestsCount = 0;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-secondary text-foreground md:flex-row">
      <Sidebar
        userName={session.user.name}
        userEmail={session.user.email}
        userRole={session.user.role}
        pendingRequestsCount={pendingRequestsCount}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
