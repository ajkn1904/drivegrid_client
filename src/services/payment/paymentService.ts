import { IAdminPayment, IApiResponse, IPaymentSummary } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

export interface PaymentInitResponse {
  paymentUrl: string;
  transactionId: string;
}

export async function initBookingPayment(
  bookingId: string,
  accessToken: string
): Promise<IApiResponse<PaymentInitResponse>> {
  const res = await serverFetch.post(`/payments/init/${bookingId}`, {
    accessToken,
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to initialize payment");
  }
  return data;
}

export interface VerifiedPaymentDetail extends IPaymentSummary {
  booking: {
    id: string;
    startDate: string;
    endDate: string;
    totalDays: number;
    status: string;
    vehicle: {
      id: string;
      title: string;
      city: string;
      plateNumber: string;
    };
  };
}

export async function getPaymentByTransactionId(
  transactionId: string,
  accessToken: string
): Promise<VerifiedPaymentDetail | null> {
  const res = await serverFetch.get(
    `/payments/verify/${encodeURIComponent(transactionId)}`,
    {
      accessToken,
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data?.success ? data.data : null;
}

export interface AdminPaymentsResponse extends IApiResponse<IAdminPayment[]> {
  totalRevenue: number;
}

export async function getAllPayments(
  accessToken: string,
  limit = 50
): Promise<AdminPaymentsResponse> {
  const res = await serverFetch.get(`/payments?limit=${limit}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load payments");
  }
  return data;
}
