import { IApiResponse, IBooking, TBookingStatus } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

export interface CreateBookingPayload {
  vehicleId: string;
  startDate: string;
  endDate: string;
  pickupNote?: string;
}

export async function createBooking(
  accessToken: string,
  payload: CreateBookingPayload
): Promise<IApiResponse<IBooking>> {
  const res = await serverFetch.post("/bookings", {
    accessToken,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to create booking");
  }
  return data;
}

export async function getMyBookings(
  accessToken: string,
  limit = 50
): Promise<IApiResponse<IBooking[]>> {
  const res = await serverFetch.get(`/bookings/my-bookings?limit=${limit}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load your bookings");
  }
  return data;
}

export async function getOwnerBookings(
  accessToken: string,
  limit = 50
): Promise<IApiResponse<IBooking[]>> {
  const res = await serverFetch.get(`/bookings/owner-bookings?limit=${limit}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load rental requests");
  }
  return data;
}

export async function getAllBookings(
  accessToken: string,
  limit = 50
): Promise<IApiResponse<IBooking[]>> {
  const res = await serverFetch.get(`/bookings?limit=${limit}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load bookings");
  }
  return data;
}

export async function getBookingById(
  id: string,
  accessToken: string
): Promise<IBooking | null> {
  const res = await serverFetch.get(`/bookings/${id}`, {
    accessToken,
    cache: "no-store",
  });
  if (res.status === 404 || res.status === 403) return null;
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load booking details");
  }
  return data.data;
}

export async function updateBookingStatus(
  id: string,
  accessToken: string,
  status: Extract<TBookingStatus, "APPROVED" | "COMPLETED" | "CANCELLED">,
  cancelReason?: string
): Promise<IApiResponse<IBooking>> {
  const res = await serverFetch.patch(`/bookings/${id}/status`, {
    accessToken,
    body: JSON.stringify({ status, cancelReason }),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to update booking status");
  }
  return data;
}
