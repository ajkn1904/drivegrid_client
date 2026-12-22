import { z } from "zod";

export const createBookingSchema = z
  .object({
    startDate: z.string().min(1, "Select a pickup date"),
    endDate: z.string().min(1, "Select a return date"),
    pickupNote: z.string().trim().max(300, "Note must be under 300 characters").optional(),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) return true;
      return new Date(data.endDate) >= new Date(data.startDate);
    },
    {
      message: "Return date must be on or after pickup date",
      path: ["endDate"],
    }
  );

export type TCreateBookingFormValues = z.infer<typeof createBookingSchema>;
