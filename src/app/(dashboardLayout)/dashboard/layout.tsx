import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import Sidebar from "@/src/components/shared/Sidebar";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getUserSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-secondary text-foreground md:flex-row">
      <Sidebar
        userName={session.user.name}
        userEmail={session.user.email}
        userRole={session.user.role}
      />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
