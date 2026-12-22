import { z } from "zod";

const currentYear = new Date().getFullYear();

export const vehicleFormSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(100),
  brand: z.string().trim().min(2, "Brand is required").max(50),
  model: z.string().trim().min(1, "Model is required").max(50),
  year: z.coerce
    .number()
    .int("Year must be a whole number")
    .min(1990, "Year must be 1990 or later")
    .max(currentYear + 1, "Invalid year"),
  type: z.enum(["CAR", "BIKE"]),
  transmission: z.enum(["MANUAL", "AUTOMATIC"]),
  fuelType: z.enum(["PETROL", "DIESEL", "ELECTRIC", "HYBRID"]),
  seats: z.coerce.number().int().min(1, "At least 1 seat").max(20, "Max 20 seats"),
  city: z.string().trim().min(2, "City is required").max(60),
  address: z.string().trim().min(4, "Pickup address is required").max(200),
  pricePerDay: z.coerce
    .number()
    .positive("Price per day must be greater than 0")
    .max(1000000, "Price is too high"),
  plateNumber: z.string().trim().min(3, "Plate number is required").max(30),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(2000),
  imageUrlsText: z.string().optional(),
  isAvailable: z.boolean().default(true),
});

export type TVehicleFormInput = z.input<typeof vehicleFormSchema>;
export type TVehicleFormValues = z.output<typeof vehicleFormSchema>;

export function parseImageUrls(text?: string): string[] {
  if (!text?.trim()) return [];
  return text
    .split(/\n|,/)
    .map((line) => line.trim())
    .filter(Boolean);
}
