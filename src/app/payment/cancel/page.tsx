import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export default async function PaymentCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ transactionId?: string }>;
}) {
  const { transactionId } = await searchParams;

  return (
    <section className="flex min-h-screen items-center justify-center bg-secondary px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-foreground border border-border">
            <XCircle className="size-6" />
          </span>
          <CardTitle className="mt-2">Payment Cancelled</CardTitle>
          <CardDescription>
            You cancelled the checkout session. You can complete payment anytime from your
            bookings dashboard.
          </CardDescription>
        </CardHeader>

        {transactionId && (
          <CardContent className="text-sm text-muted-foreground">
            Transaction ID:{" "}
            <span className="font-mono font-medium text-foreground">{transactionId}</span>
          </CardContent>
        )}

        <CardFooter className="flex justify-center gap-3">
          <Button asChild>
            <Link href="/dashboard/customer/my-bookings">Go to My Bookings</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/vehicles">Browse Vehicles</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
