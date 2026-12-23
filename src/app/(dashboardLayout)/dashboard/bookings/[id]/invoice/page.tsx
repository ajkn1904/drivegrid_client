import { notFound, redirect } from "next/navigation";
import { Car } from "lucide-react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getBookingById } from "@/src/services/booking/bookingService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import InvoicePrintActions from "@/src/components/modules/bookings/InvoicePrintActions";
import { Badge } from "@/src/components/ui/badge";
import { Separator } from "@/src/components/ui/separator";

export const dynamic = "force-dynamic";

export default async function BookingInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getUserSession();

  if (!session?.user) {
    redirect(`/login?callbackUrl=/dashboard/bookings/${id}/invoice`);
  }

  const booking = await getBookingById(id, session.user.accessToken);
  if (!booking) {
    notFound();
  }

  const invoiceNumber =
    booking.payment?.transactionId || `INV-${booking.id.slice(0, 8).toUpperCase()}`;
  const issuedDate = booking.payment?.paidAt || booking.createdAt;
  const dailyRate = Number(booking.vehicle.pricePerDay);
  const totalAmount = Number(booking.totalAmount);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <InvoicePrintActions />

      <article className="rounded-lg border border-border bg-background p-8 shadow-xs print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Car className="size-5" />
            </span>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Drive<span className="text-primary">Grid</span>
              </h1>
              <p className="text-xs text-muted-foreground">Car &amp; Bike Rental Receipt</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Invoice
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-foreground">
              {invoiceNumber}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Issued: {new Date(issuedDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Parties */}
        <div className="grid gap-6 text-sm sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Billed To
            </p>
            <p className="font-semibold text-foreground">{booking.customer.name}</p>
            <p className="text-muted-foreground">{booking.customer.email}</p>
            {booking.customer.phone && (
              <p className="text-muted-foreground">{booking.customer.phone}</p>
            )}
          </div>

          <div className="space-y-1 sm:text-right">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Fleet Owner
            </p>
            <p className="font-semibold text-foreground">{booking.owner.name}</p>
            <p className="text-muted-foreground">{booking.owner.email}</p>
            {booking.owner.phone && (
              <p className="text-muted-foreground">{booking.owner.phone}</p>
            )}
          </div>
        </div>

        {/* Status strip */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-md border border-border bg-secondary px-4 py-3 text-xs">
          <span className="font-medium text-muted-foreground">Booking Status:</span>
          <Badge variant={booking.status === "CANCELLED" ? "dark" : "default"}>
            {booking.status}
          </Badge>
          <span className="ml-auto font-medium text-muted-foreground">Payment Status:</span>
          <Badge variant={booking.paymentStatus === "PAID" ? "accent" : "outline"}>
            {booking.paymentStatus}
          </Badge>
        </div>

        {/* Line items */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium tracking-wide text-muted-foreground uppercase">
                <th className="py-3 pr-4">Description</th>
                <th className="px-4 py-3">Rate / Day</th>
                <th className="px-4 py-3">Days</th>
                <th className="py-3 pl-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-4 pr-4">
                  <p className="font-medium text-foreground">{booking.vehicle.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Plate: {booking.vehicle.plateNumber} &middot;{" "}
                    {booking.vehicle.address
                      ? `${booking.vehicle.address}, ${booking.vehicle.city}`
                      : booking.vehicle.city}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Rental period: {new Date(booking.startDate).toLocaleDateString()} &rarr;{" "}
                    {new Date(booking.endDate).toLocaleDateString()}
                  </p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-muted-foreground">
                  {formatBDT(dailyRate)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-muted-foreground">
                  {booking.totalDays}
                </td>
                <td className="py-4 pl-4 text-right font-medium whitespace-nowrap text-foreground">
                  {formatBDT(totalAmount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-6 flex justify-end">
          <div className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatBDT(totalAmount)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Gateway</span>
              <span>{booking.payment?.gatewayName || "SSLCOMMERZ"}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-semibold text-foreground">
              <span>Total {booking.paymentStatus === "PAID" ? "Paid" : "Due"}</span>
              <span className="text-primary">{formatBDT(totalAmount)}</span>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="space-y-1 text-center text-xs text-muted-foreground">
          <p>Booking Reference: {booking.id}</p>
          <p>
            This invoice was generated electronically by DriveGrid and is valid without a
            physical signature.
          </p>
        </div>
      </article>
    </div>
  );
}
