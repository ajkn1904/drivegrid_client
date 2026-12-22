import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .optional()
      .refine((v) => !v || v.length >= 7, "Phone number looks too short"),
    role: z.enum(["CUSTOMER", "OWNER"]),
    password: z.string().min(6, "Password must be at least 6 characters").max(72),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TLoginFormValues = z.infer<typeof loginSchema>;
export type TRegisterFormValues = z.infer<typeof registerSchema>;
