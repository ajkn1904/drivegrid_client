import { redirect } from "next/navigation";
import Link from "next/link";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getDashboardOverview } from "@/src/services/dashboard/dashboardService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export const dynamic = "force-dynamic";

function getStatCards(role: string, metrics: Record<string, number>) {
  if (role === "ADMIN") {
    return [
      { label: "Total Users", value: metrics.totalUsers ?? 0, hint: `${metrics.blockedUsers ?? 0} blocked` },
      { label: "Total Vehicles", value: metrics.totalVehicles ?? 0, hint: `${metrics.availableVehicles ?? 0} available` },
      { label: "Total Bookings", value: metrics.totalBookings ?? 0, hint: `${metrics.paidPayments ?? 0} paid payments` },
      { label: "Verified Revenue", value: formatBDT(metrics.totalRevenue ?? 0), hint: "SSLCommerz confirmed" },
    ];
  }
  if (role === "OWNER") {
    return [
      { label: "My Vehicles", value: metrics.totalVehicles ?? 0, hint: `${metrics.availableVehicles ?? 0} active` },
      { label: "Total Bookings", value: metrics.totalBookings ?? 0, hint: "Across your fleet" },
      { label: "Pending Approvals", value: metrics.pendingApprovals ?? 0, hint: "Paid & waiting" },
      { label: "Gross Earnings", value: formatBDT(metrics.totalEarnings ?? 0), hint: "Verified bookings" },
    ];
  }
  return [
    { label: "Total Bookings", value: metrics.totalBookings ?? 0, hint: "All reservations" },
    { label: "Active Trips", value: metrics.activeTrips ?? 0, hint: "Paid or approved" },
    { label: "Completed Trips", value: metrics.completedTrips ?? 0, hint: `${metrics.totalReviews ?? 0} reviewed` },
    { label: "Total Spent", value: formatBDT(metrics.totalSpent ?? 0), hint: "Verified payments" },
  ];
}

export default async function DashboardHomePage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");

  const overview = await getDashboardOverview(session.user.accessToken);
  const cards = getStatCards(overview.role, overview.metrics);
  const maxBar = Math.max(1, ...overview.bookingsByStatus.map((s) => s.count));

  const bookingsHref =
    overview.role === "ADMIN"
      ? "/dashboard/admin/manage-bookings"
      : overview.role === "OWNER"
        ? "/dashboard/owner/bookings"
        : "/dashboard/customer/my-bookings";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Welcome back, {session.user.name || "User"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Live database summary for your {overview.role.toLowerCase()} account.
          </p>
        </div>
        <Badge variant="accent">{overview.role} DASHBOARD</Badge>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader>
              <CardDescription>{card.label}</CardDescription>
              <CardTitle className="text-2xl">{card.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">{card.hint}</CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Strict 3-color bar chart */}
        <Card>
          <CardHeader>
            <CardTitle>Bookings by Status</CardTitle>
            <CardDescription>Real-time distribution from PostgreSQL</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {overview.bookingsByStatus.map((item) => {
              const widthPercent = Math.round((item.count / maxBar) * 100);
              return (
                <div key={item.status} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-foreground">{item.status}</span>
                    <span className="text-muted-foreground">{item.count}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${item.count > 0 ? Math.max(4, widthPercent) : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Recent bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>Latest 5 reservations</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href={bookingsHref}>View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {overview.recentBookings.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No bookings recorded yet.
              </p>
            ) : (
              <div className="space-y-3">
                {overview.recentBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between gap-3 rounded-md border border-border bg-secondary/50 px-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-foreground">
                        {booking.vehicle.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {booking.customer?.name || booking.vehicle.plateNumber} &middot;{" "}
                        {formatBDT(booking.totalAmount)}
                      </p>
                    </div>
                    <Badge
                      variant={
                        booking.status === "APPROVED" || booking.status === "COMPLETED"
                          ? "default"
                          : booking.status === "PAID"
                            ? "accent"
                            : booking.status === "CANCELLED"
                              ? "dark"
                              : "secondary"
                      }
                    >
                      {booking.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
