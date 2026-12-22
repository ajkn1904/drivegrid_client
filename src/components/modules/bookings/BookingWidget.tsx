"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useState } from "react";
import { CalendarCheck, Loader2, ShieldCheck } from "lucide-react";
import {
  createBookingSchema,
  TCreateBookingFormValues,
} from "@/src/zodValidations/booking.validation";
import { createBooking } from "@/src/services/booking/bookingService";
import { initBookingPayment } from "@/src/services/payment/paymentService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Separator } from "@/src/components/ui/separator";

interface BookingWidgetProps {
  vehicleId: string;
  ownerId: string;
  pricePerDay: number;
  isAvailable: boolean;
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function computeDays(start?: string, end?: string): number {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return 0;
  return Math.round((e.getTime() - s.getTime()) / MS_PER_DAY) + 1;
}

export default function BookingWidget({
  vehicleId,
  ownerId,
  pricePerDay,
  isAvailable,
}: BookingWidgetProps) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [payStage, setPayStage] = useState<string | null>(null);
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TCreateBookingFormValues>({
    resolver: zodResolver(createBookingSchema),
    defaultValues: {
      startDate: today,
      endDate: today,
      pickupNote: "",
    },
  });

  const startDate = useWatch({ control, name: "startDate" });
  const endDate = useWatch({ control, name: "endDate" });
  const totalDays = computeDays(startDate, endDate);
  const estimatedTotal = totalDays * pricePerDay;

  const isOwnVehicle = session?.user?.id === ownerId;

  const onSubmit = async (values: TCreateBookingFormValues) => {
    if (!session?.user?.accessToken) {
      router.push(`/login?callbackUrl=/vehicles/${vehicleId}`);
      return;
    }

    try {
      setPayStage("Reserving dates...");
      const bookingRes = await createBooking(session.user.accessToken, {
        vehicleId,
        startDate: values.startDate,
        endDate: values.endDate,
        pickupNote: values.pickupNote || undefined,
      });

      setPayStage("Redirecting to SSLCommerz...");
      try {
        const paymentRes = await initBookingPayment(
          bookingRes.data.id,
          session.user.accessToken
        );
        window.location.assign(paymentRes.data.paymentUrl);
      } catch (payError) {
        toast.warning(
          payError instanceof Error
            ? `Booking saved as Pending. ${payError.message}`
            : "Booking saved as Pending. Complete payment from My Bookings."
        );
        router.push("/dashboard/customer/my-bookings");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Booking failed");
    } finally {
      setPayStage(null);
    }
  };

  if (!isAvailable) {
    return (
      <Button className="w-full" disabled>
        Currently Unavailable
      </Button>
    );
  }

  if (status === "loading") {
    return <div className="h-32 animate-pulse rounded-md bg-secondary" />;
  }

  if (!session?.user) {
    return (
      <div className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Sign in to reserve dates and complete payment online.
        </p>
        <Button className="w-full" asChild>
          <Link href={`/login?callbackUrl=/vehicles/${vehicleId}`}>
            <CalendarCheck className="size-4" />
            Sign in to book
          </Link>
        </Button>
      </div>
    );
  }

  if (isOwnVehicle) {
    return (
      <div className="space-y-3">
        <p className="rounded-md border border-border bg-secondary p-3 text-xs text-muted-foreground">
          You own this vehicle. Manage its availability or pricing from your fleet
          dashboard.
        </p>
        <Button variant="outline" className="w-full" asChild>
          <Link href={`/dashboard/owner/edit-vehicle/${vehicleId}`}>
            Edit this vehicle
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="startDate">Pickup date</Label>
          <Input id="startDate" type="date" min={today} {...register("startDate")} />
          {errors.startDate && (
            <p className="text-xs font-medium text-primary">{errors.startDate.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="endDate">Return date</Label>
          <Input
            id="endDate"
            type="date"
            min={startDate || today}
            {...register("endDate")}
          />
          {errors.endDate && (
            <p className="text-xs font-medium text-primary">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="pickupNote">Pickup note (optional)</Label>
        <Textarea
          id="pickupNote"
          className="min-h-16"
          placeholder="Preferred pickup time or delivery instructions..."
          {...register("pickupNote")}
        />
        {errors.pickupNote && (
          <p className="text-xs font-medium text-primary">{errors.pickupNote.message}</p>
        )}
      </div>

      {totalDays > 0 && (
        <>
          <Separator />
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>
                {formatBDT(pricePerDay)} &times; {totalDays}{" "}
                {totalDays === 1 ? "day" : "days"}
              </span>
              <span>{formatBDT(estimatedTotal)}</span>
            </div>
            <div className="flex justify-between font-semibold text-foreground">
              <span>Estimated Total</span>
              <span>{formatBDT(estimatedTotal)}</span>
            </div>
          </div>
        </>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        {payStage || "Reserve & Pay Online"}
      </Button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-primary" />
        Final price &amp; availability verified server-side.
      </p>
    </form>
  );
}
