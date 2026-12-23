import { TBookingStatus, TPaymentStatus, TVehicleType } from "./enum";

export interface IPaymentSummary {
  id: string;
  transactionId: string;
  amount: string | number;
  currency: string;
  status: TPaymentStatus;
  gatewayName: string;
  paidAt?: string | null;
  createdAt?: string;
}

export interface IBooking {
  id: string;
  vehicleId: string;
  customerId: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalAmount: string | number;
  status: TBookingStatus;
  paymentStatus: TPaymentStatus;
  pickupNote?: string | null;
  cancelReason?: string | null;
  createdAt: string;
  updatedAt: string;
  vehicle: {
    id: string;
    title: string;
    type: TVehicleType;
    city: string;
    address?: string;
    plateNumber: string;
    pricePerDay: string | number;
    images: string[];
  };
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
  owner: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
  payment?: IPaymentSummary | null;
  review?: {
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
  } | null;
}

export interface IAdminPayment {
  id: string;
  transactionId: string;
  amount: string | number;
  currency: string;
  status: TPaymentStatus;
  gatewayName: string;
  paidAt?: string | null;
  createdAt: string;
  customer: {
    id: string;
    name: string;
    email: string;
  };
  booking: {
    id: string;
    status: TBookingStatus;
    vehicle: {
      title: string;
      plateNumber: string;
    };
  };
}
