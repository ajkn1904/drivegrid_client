import { IApiResponse, IVehicle, IVehicleQueryParams } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

function toQueryString(params: IVehicleQueryParams = {}): string {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      qs.set(key, String(value));
    }
  });
  const encoded = qs.toString();
  return encoded ? `?${encoded}` : "";
}

export async function getAllVehicles(
  params: IVehicleQueryParams = {}
): Promise<IApiResponse<IVehicle[]>> {
  const res = await serverFetch.get(`/vehicles${toQueryString(params)}`, {
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load vehicles");
  }
  return data;
}

export async function getVehicleCities(): Promise<string[]> {
  try {
    const res = await serverFetch.get("/vehicles/cities", {
      next: { revalidate: 120 },
    });
    const data = await res.json();
    return res.ok && data?.success ? data.data : [];
  } catch {
    return [];
  }
}

export async function getVehicleById(id: string): Promise<IVehicle | null> {
  const res = await serverFetch.get(`/vehicles/${id}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load vehicle details");
  }
  return data.data;
}

export async function getMyVehicles(
  accessToken: string,
  params: IVehicleQueryParams = {}
): Promise<IApiResponse<IVehicle[]>> {
  const res = await serverFetch.get(`/vehicles/my-vehicles${toQueryString(params)}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load your vehicles");
  }
  return data;
}

export interface VehicleMutationPayload {
  title: string;
  brand: string;
  model: string;
  year: number;
  type: "CAR" | "BIKE";
  transmission: "MANUAL" | "AUTOMATIC";
  fuelType: "PETROL" | "DIESEL" | "ELECTRIC" | "HYBRID";
  seats: number;
  city: string;
  address: string;
  pricePerDay: number;
  plateNumber: string;
  description: string;
  images: string[];
  isAvailable: boolean;
}

export async function createVehicle(
  accessToken: string,
  payload: VehicleMutationPayload,
  files: File[] = []
): Promise<IApiResponse<IVehicle>> {
  const body =
    files.length > 0
      ? (() => {
          const formData = new FormData();
          formData.append("data", JSON.stringify(payload));
          files.forEach((file) => formData.append("images", file));
          return formData;
        })()
      : JSON.stringify(payload);

  const res = await serverFetch.post("/vehicles", {
    accessToken,
    body,
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to create vehicle");
  }
  return data;
}

export async function updateVehicle(
  id: string,
  accessToken: string,
  payload: Partial<VehicleMutationPayload>,
  files: File[] = []
): Promise<IApiResponse<IVehicle>> {
  const body =
    files.length > 0
      ? (() => {
          const formData = new FormData();
          formData.append("data", JSON.stringify(payload));
          files.forEach((file) => formData.append("images", file));
          return formData;
        })()
      : JSON.stringify(payload);

  const res = await serverFetch.patch(`/vehicles/${id}`, {
    accessToken,
    body,
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to update vehicle");
  }
  return data;
}

export async function deleteVehicle(id: string, accessToken: string): Promise<void> {
  const res = await serverFetch.delete(`/vehicles/${id}`, {
    accessToken,
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to delete vehicle");
  }
}
