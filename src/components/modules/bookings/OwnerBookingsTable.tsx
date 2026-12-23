"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CalendarCheck, CheckCircle2, FileText, Loader2, XCircle } from "lucide-react";
import { IBooking, TBookingStatus } from "@/src/types";
import { updateBookingStatus } from "@/src/services/booking/bookingService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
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

interface OwnerBookingsTableProps {
  bookings: IBooking[];
  accessToken: string;
  showOwnerColumn?: boolean;
}

export default function OwnerBookingsTable({
  bookings,
  accessToken,
  showOwnerColumn = false,
}: OwnerBookingsTableProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleTransition = async (
    bookingId: string,
    status: Extract<TBookingStatus, "APPROVED" | "COMPLETED" | "CANCELLED">
  ) => {
    setBusyId(bookingId);
    try {
      const res = await updateBookingStatus(bookingId, accessToken, status);
      toast.success(res.message || `Booking marked as ${status}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  };

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-background py-16 text-center">
        <CalendarCheck className="size-10 text-muted-foreground" />
        <h2 className="mt-3 text-base font-semibold text-foreground">
          No rental bookings found
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Customer reservations will appear here once booked.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vehicle</TableHead>
            <TableHead>Customer</TableHead>
            {showOwnerColumn && <TableHead>Owner</TableHead>}
            <TableHead>Dates</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => {
            const isBusy = busyId === booking.id;
            const canApprove =
              booking.status === "PAID" && booking.paymentStatus === "PAID";
            const canComplete = booking.status === "APPROVED";
            const canCancel =
              booking.status === "PENDING" ||
              booking.status === "PAID" ||
              booking.status === "APPROVED";
            const canInvoice =
              booking.paymentStatus === "PAID" ||
              booking.status === "APPROVED" ||
              booking.status === "COMPLETED";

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
                    {booking.vehicle.plateNumber}
                  </p>
                </TableCell>
                <TableCell>
                  <p className="text-sm font-medium text-foreground">
                    {booking.customer.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {booking.customer.email}
                  </p>
                </TableCell>
                {showOwnerColumn && (
                  <TableCell className="text-sm text-muted-foreground">
                    {booking.owner.name}
                  </TableCell>
                )}
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(booking.startDate).toLocaleDateString()} &rarr;{" "}
                  {new Date(booking.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell className="font-medium">
                  {formatBDT(booking.totalAmount)}
                </TableCell>
                <TableCell>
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
                </TableCell>
                <TableCell>
                  <Badge variant={booking.paymentStatus === "PAID" ? "accent" : "outline"}>
                    {booking.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    {canApprove && (
                      <Button
                        size="sm"
                        disabled={isBusy}
                        onClick={() => handleTransition(booking.id, "APPROVED")}
                      >
                        {isBusy ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="size-3.5" />
                        )}
                        Approve
                      </Button>
                    )}
                    {canComplete && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={isBusy}
                        onClick={() => handleTransition(booking.id, "COMPLETED")}
                      >
                        Complete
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
                    {canCancel && (
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={isBusy}
                        onClick={() => handleTransition(booking.id, "CANCELLED")}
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
