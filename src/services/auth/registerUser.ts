import { serverFetch } from "@/src/utils/server-fetch";
import { IApiResponse, IAuthUser } from "@/src/types";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role: "CUSTOMER" | "OWNER";
}

export async function registerUser(
  payload: RegisterPayload
): Promise<IApiResponse<{ user: IAuthUser; accessToken: string }>> {
  const res = await serverFetch.post("/auth/register", {
    body: JSON.stringify(payload),
  });
  const data = await res.json();

  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Registration failed");
  }

  return data;
}
