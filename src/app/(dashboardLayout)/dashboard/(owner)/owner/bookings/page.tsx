import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getOwnerBookings } from "@/src/services/booking/bookingService";
import OwnerBookingsTable from "@/src/components/modules/bookings/OwnerBookingsTable";

export const dynamic = "force-dynamic";

export default async function OwnerBookingsPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/owner/bookings");

  const result = await getOwnerBookings(session.user.accessToken);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Rental Requests
        </h1>
        <p className="text-sm text-muted-foreground">
          Approve paid reservations, mark trips completed, or cancel when needed.
        </p>
      </div>

      <OwnerBookingsTable
        bookings={result.data}
        accessToken={session.user.accessToken}
      />
    </div>
  );
}
