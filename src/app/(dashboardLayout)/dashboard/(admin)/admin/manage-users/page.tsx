import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getAllUsers } from "@/src/services/user/userService";
import AdminUsersTable from "@/src/components/modules/dashboard/AdminUsersTable";

export const dynamic = "force-dynamic";

export default async function AdminManageUsersPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/admin/manage-users");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const result = await getAllUsers(session.user.accessToken);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Manage Users
        </h1>
        <p className="text-sm text-muted-foreground">
          View all registered users, adjust roles, or block/unblock access.
        </p>
      </div>

      <AdminUsersTable
        users={result.data}
        actingAdminId={session.user.id}
        accessToken={session.user.accessToken}
      />
    </div>
  );
}
