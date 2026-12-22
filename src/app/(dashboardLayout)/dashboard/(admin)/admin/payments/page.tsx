import { redirect } from "next/navigation";
import { CreditCard } from "lucide-react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getAllPayments } from "@/src/services/payment/paymentService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/admin/payments");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const result = await getAllPayments(session.user.accessToken);
  const payments = result.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            All Payments
          </h1>
          <p className="text-sm text-muted-foreground">
            Server-verified SSLCommerz transaction history across DriveGrid.
          </p>
        </div>

        <Card className="min-w-52 py-4">
          <CardHeader className="px-5">
            <CardDescription>Verified Revenue</CardDescription>
            <CardTitle className="text-2xl text-primary">
              {formatBDT(result.totalRevenue)}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {payments.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-background py-16 text-center">
          <CreditCard className="size-10 text-muted-foreground" />
          <h2 className="mt-3 text-base font-semibold text-foreground">No payments yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Verified customer payments will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-background">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Paid At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-mono text-xs text-foreground">
                    {payment.transactionId}
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium text-foreground">
                      {payment.customer.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {payment.customer.email}
                    </p>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm text-foreground">
                      {payment.booking.vehicle.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {payment.booking.vehicle.plateNumber}
                    </p>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatBDT(payment.amount)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        payment.status === "PAID"
                          ? "accent"
                          : payment.status === "FAILED" || payment.status === "CANCELLED"
                            ? "dark"
                            : "outline"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {payment.paidAt
                      ? new Date(payment.paidAt).toLocaleString()
                      : "Pending"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
