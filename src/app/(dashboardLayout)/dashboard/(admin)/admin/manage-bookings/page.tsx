import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getAllBookings } from "@/src/services/booking/bookingService";
import OwnerBookingsTable from "@/src/components/modules/bookings/OwnerBookingsTable";

export const dynamic = "force-dynamic";

export default async function AdminManageBookingsPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/admin/manage-bookings");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const result = await getAllBookings(session.user.accessToken);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Manage All Bookings
        </h1>
        <p className="text-sm text-muted-foreground">
          Platform-wide reservation oversight and status control.
        </p>
      </div>

      <OwnerBookingsTable
        bookings={result.data}
        accessToken={session.user.accessToken}
        showOwnerColumn
      />
    </div>
  );
}
