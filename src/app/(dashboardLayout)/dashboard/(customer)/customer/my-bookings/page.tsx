import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getMyBookings } from "@/src/services/booking/bookingService";
import CustomerBookingsTable from "@/src/components/modules/bookings/CustomerBookingsTable";

export const dynamic = "force-dynamic";

export default async function MyBookingsPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/customer/my-bookings");

  const result = await getMyBookings(session.user.accessToken);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          My Bookings
        </h1>
        <p className="text-sm text-muted-foreground">
          Track reservation status, complete pending payments, or manage cancellations.
        </p>
      </div>

      <CustomerBookingsTable
        bookings={result.data}
        accessToken={session.user.accessToken}
      />
    </div>
  );
}
