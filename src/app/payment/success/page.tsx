import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getPaymentByTransactionId } from "@/src/services/payment/paymentService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export const dynamic = "force-dynamic";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ transactionId?: string }>;
}) {
  const { transactionId } = await searchParams;
  const session = await getUserSession();

  const payment =
    transactionId && session?.user?.accessToken
      ? await getPaymentByTransactionId(transactionId, session.user.accessToken)
      : null;

  return (
    <section className="flex min-h-screen items-center justify-center bg-secondary px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
            <CheckCircle2 className="size-6" />
          </span>
          <CardTitle className="mt-2">Payment Verified</CardTitle>
          <CardDescription>
            Your payment was confirmed server-side with SSLCommerz.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-2 text-sm text-muted-foreground">
          {transactionId && (
            <p>
              Transaction ID:{" "}
              <span className="font-mono font-medium text-foreground">
                {transactionId}
              </span>
            </p>
          )}
          {payment && (
            <>
              <p>
                Vehicle:{" "}
                <span className="font-medium text-foreground">
                  {payment.booking.vehicle.title}
                </span>
              </p>
              <p>
                Amount Paid:{" "}
                <span className="font-semibold text-foreground">
                  {formatBDT(payment.amount)}
                </span>
              </p>
            </>
          )}
        </CardContent>

        <CardFooter className="flex flex-wrap justify-center gap-3">
          {payment?.booking?.id && (
            <Button asChild>
              <Link href={`/dashboard/bookings/${payment.booking.id}/invoice`}>
                Download Invoice
              </Link>
            </Button>
          )}
          <Button variant={payment?.booking?.id ? "outline" : "default"} asChild>
            <Link href="/dashboard/customer/my-bookings">View My Bookings</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/vehicles">Browse More</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
