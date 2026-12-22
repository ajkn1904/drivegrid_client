import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export default async function PaymentFailPage({
  searchParams,
}: {
  searchParams: Promise<{ transactionId?: string }>;
}) {
  const { transactionId } = await searchParams;

  return (
    <section className="flex min-h-screen items-center justify-center bg-secondary px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-foreground text-background">
            <AlertCircle className="size-6" />
          </span>
          <CardTitle className="mt-2">Payment Failed</CardTitle>
          <CardDescription>
            We could not verify this payment. Your booking remains unpaid until completed.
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
            <Link href="/dashboard/customer/my-bookings">Retry from My Bookings</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/vehicles">Back to Vehicles</Link>
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
}
