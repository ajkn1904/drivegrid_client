import { IApiResponse } from "@/src/types";
import { serverFetch } from "@/src/utils/server-fetch";

export async function createReview(
  accessToken: string,
  payload: { bookingId: string; rating: number; comment: string }
): Promise<IApiResponse<unknown>> {
  const res = await serverFetch.post("/reviews", {
    accessToken,
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || "Failed to submit review");
  }
  return data;
}
