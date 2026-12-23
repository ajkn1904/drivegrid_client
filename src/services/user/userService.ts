import { IApiResponse, TRole } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

export interface IManagedUser {
  id: string;
  name: string;
  email: string;
  role: TRole;
  authProvider: "CREDENTIALS" | "GOOGLE";
  phone?: string | null;
  avatarUrl?: string | null;
  isBlocked: boolean;
  createdAt: string;
  _count?: {
    vehicles: number;
    customerBookings: number;
  };
}

export async function getAllUsers(
  accessToken: string,
  params: { searchTerm?: string; role?: string; limit?: string } = {}
): Promise<IApiResponse<IManagedUser[]>> {
  const qs = new URLSearchParams();
  if (params.searchTerm) qs.set("searchTerm", params.searchTerm);
  if (params.role) qs.set("role", params.role);
  qs.set("limit", params.limit || "50");

  const res = await serverFetch.get(`/users?${qs.toString()}`, {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load users");
  }
  return data;
}

export async function updateUserRole(
  id: string,
  role: TRole,
  accessToken: string
): Promise<IApiResponse<IManagedUser>> {
  const res = await serverFetch.patch(`/users/${id}/role`, {
    accessToken,
    body: JSON.stringify({ role }),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to update role");
  }
  return data;
}

export async function updateUserBlockStatus(
  id: string,
  isBlocked: boolean,
  accessToken: string
): Promise<IApiResponse<IManagedUser>> {
  const res = await serverFetch.patch(`/users/${id}/status`, {
    accessToken,
    body: JSON.stringify({ isBlocked }),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to update user status");
  }
  return data;
}

export async function updateMyProfile(
  accessToken: string,
  payload: {
    name?: string;
    phone?: string;
    avatarUrl?: string;
    removeAvatar?: boolean;
  },
  avatarFile?: File | null
): Promise<IApiResponse<IManagedUser>> {
  const body = avatarFile
    ? (() => {
        const formData = new FormData();
        formData.append("data", JSON.stringify(payload));
        formData.append("avatar", avatarFile);
        return formData;
      })()
    : JSON.stringify(payload);

  const res = await serverFetch.patch("/users/me", {
    accessToken,
    body,
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to update profile");
  }
  return data;
}

export async function getMyProfile(accessToken: string): Promise<IManagedUser> {
  const res = await serverFetch.get("/auth/me", {
    accessToken,
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to load profile");
  }
  return data.data;
}
