import { TFuelType, TTransmission, TVehicleType } from "./enum";

export interface IVehicleOwner {
  id: string;
  name: string;
  avatarUrl?: string | null;
  phone?: string | null;
}

export interface IVehicleBookedRange {
  startDate: string;
  endDate: string;
  status: string;
}

export interface IVehicleReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  customer: {
    id: string;
    name: string;
    avatarUrl?: string | null;
  };
}

export interface IVehicle {
  id: string;
  ownerId: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  type: TVehicleType;
  transmission: TTransmission;
  fuelType: TFuelType;
  seats: number;
  city: string;
  address: string;
  pricePerDay: string | number;
  plateNumber: string;
  description: string;
  images: string[];
  isAvailable: boolean;
  isBooked?: boolean;
  activeBookingCount?: number;
  avgRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
  owner: IVehicleOwner;
  bookings?: IVehicleBookedRange[];
  reviews?: IVehicleReview[];
}

export interface IVehicleQueryParams {
  searchTerm?: string;
  type?: string;
  city?: string;
  transmission?: string;
  fuelType?: string;
  minPrice?: string;
  maxPrice?: string;
  isAvailable?: string;
  sortBy?: string;
  sortOrder?: string;
  startDate?: string;
  endDate?: string;
  page?: string;
  limit?: string;
}
