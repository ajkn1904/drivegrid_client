import { redirect } from "next/navigation";

export default async function PaymentCallbackPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; transactionId?: string }>;
}) {
  const { status, transactionId } = await searchParams;
  const qs = transactionId
    ? `?transactionId=${encodeURIComponent(transactionId)}`
    : "";

  if (status === "success") redirect(`/payment/success${qs}`);
  if (status === "cancel") redirect(`/payment/cancel${qs}`);
  if (status === "fail") redirect(`/payment/fail${qs}`);
  redirect("/dashboard/customer/my-bookings");
}
