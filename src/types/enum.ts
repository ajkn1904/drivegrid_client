export const role = {
  ADMIN: "ADMIN",
  OWNER: "OWNER",
  CUSTOMER: "CUSTOMER",
} as const;

export type TRole = (typeof role)[keyof typeof role];

export type TVehicleType = "CAR" | "BIKE";
export type TTransmission = "MANUAL" | "AUTOMATIC";
export type TFuelType = "PETROL" | "DIESEL" | "ELECTRIC" | "HYBRID";

export type TBookingStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export type TPaymentStatus =
  | "UNPAID"
  | "PAID"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED";
