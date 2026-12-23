"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CalendarCheck, CreditCard, FileText, Loader2, Star, XCircle } from "lucide-react";
import { IBooking } from "@/src/types";
import { updateBookingStatus } from "@/src/services/booking/bookingService";
import { initBookingPayment } from "@/src/services/payment/paymentService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import ReviewModal from "@/src/components/modules/reviews/ReviewModal";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

function getBookingBadgeVariant(status: IBooking["status"]) {
  if (status === "COMPLETED" || status === "APPROVED") return "default";
  if (status === "PAID") return "accent";
  if (status === "CANCELLED") return "dark";
  return "secondary";
}

interface CustomerBookingsTableProps {
  bookings: IBooking[];
  accessToken: string;
}

export default function CustomerBookingsTable({
  bookings,
  accessToken,
}: CustomerBookingsTableProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  const handlePayNow = async (bookingId: string) => {
    setBusyId(bookingId);
    try {
      const res = await initBookingPayment(bookingId, accessToken);
      window.location.assign(res.data.paymentUrl);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start payment");
      setBusyId(null);
    }
  };

  const handleCancel = async (booking: IBooking) => {
    const promptText =
      booking.paymentStatus === "PAID"
        ? `Cancel booking for "${booking.vehicle.title}"? Your paid amount will be refunded.`
        : `Cancel booking for "${booking.vehicle.title}"?`;
    const confirmed = window.confirm(promptText);
    if (!confirmed) return;

    setBusyId(booking.id);
    try {
      const res = await updateBookingStatus(booking.id, accessToken, "CANCELLED");
      toast.success(res.message || "Booking cancelled");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Cancel failed");
    } finally {
      setBusyId(null);
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-background py-16 text-center">
        <CalendarCheck className="size-10 text-muted-foreground" />
        <h2 className="mt-3 text-base font-semibold text-foreground">No bookings yet</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse available cars and bikes to make your first reservation.
        </p>
        <Button size="sm" className="mt-4" asChild>
          <Link href="/vehicles">Browse vehicles</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vehicle</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Booking Status</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => {
            const isBusy = busyId === booking.id;
            const canPay =
              booking.status === "PENDING" && booking.paymentStatus !== "PAID";
            const canCancel =
              booking.status === "PENDING" || booking.status === "PAID";
            const canInvoice =
              booking.paymentStatus === "PAID" ||
              booking.status === "APPROVED" ||
              booking.status === "COMPLETED";
            const canReview = booking.status === "COMPLETED" && !booking.review;

            return (
              <TableRow key={booking.id}>
                <TableCell>
                  <Link
                    href={`/vehicles/${booking.vehicle.id}`}
                    className="font-medium text-foreground hover:text-primary"
                  >
                    {booking.vehicle.title}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {booking.vehicle.city} &middot; {booking.vehicle.plateNumber}
                  </p>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(booking.startDate).toLocaleDateString()} &rarr;{" "}
                  {new Date(booking.endDate).toLocaleDateString()}
                  <p className="text-xs">{booking.totalDays} day(s)</p>
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {formatBDT(booking.totalAmount)}
                </TableCell>
                <TableCell>
                  <Badge variant={getBookingBadgeVariant(booking.status)}>
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={booking.paymentStatus === "PAID" ? "accent" : "outline"}>
                    {booking.paymentStatus}
                  </Badge>
                  {booking.payment?.transactionId && (
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      {booking.payment.transactionId}
                    </p>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    {canPay && (
                      <Button
                        size="sm"
                        disabled={isBusy}
                        onClick={() => handlePayNow(booking.id)}
                      >
                        {isBusy ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <CreditCard className="size-3.5" />
                        )}
                        Pay now
                      </Button>
                    )}
                    {canInvoice && (
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/dashboard/bookings/${booking.id}/invoice`}>
                          <FileText className="size-3.5" />
                          Invoice
                        </Link>
                      </Button>
                    )}
                    {canReview && (
                      <ReviewModal
                        bookingId={booking.id}
                        vehicleTitle={booking.vehicle.title}
                        accessToken={accessToken}
                      />
                    )}
                    {booking.review && (
                      <Badge variant="outline" className="gap-1">
                        <Star className="size-3 fill-amber-400 text-amber-500" />
                        {booking.review.rating}/5
                      </Badge>
                    )}
                    {canCancel && (
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={isBusy}
                        onClick={() => handleCancel(booking)}
                      >
                        <XCircle className="size-3.5" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
