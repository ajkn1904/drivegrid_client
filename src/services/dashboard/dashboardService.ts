import { IApiResponse, TBookingStatus, TRole } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

export interface DashboardStatusCount {
  status: TBookingStatus;
  count: number;
}

export interface DashboardRecentBooking {
  id: string;
  status: TBookingStatus;
  paymentStatus: string;
  totalAmount: string | number;
  createdAt: string;
  vehicle: {
    title: string;
    plateNumber: string;
  };
  customer?: {
    name: string;
    email: string;
  };
}

export interface DashboardOverview {
  role: TRole;
  metrics: Record<string, number>;
  bookingsByStatus: DashboardStatusCount[];
  recentBookings: DashboardRecentBooking[];
}

export async function getDashboardOverview(
  accessToken: string
): Promise<DashboardOverview> {
  const res = await serverFetch.get("/dashboard/overview", {
    accessToken,
    cache: "no-store",
  });
  const data = (await res.json()) as IApiResponse<DashboardOverview>;
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load dashboard overview");
  }
  return data.data;
}
