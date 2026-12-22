import { TRole } from "./enum";

export interface IAuthUser {
  id: string;
  name: string;
  email: string;
  role: TRole;
  avatarUrl?: string | null;
  accessToken?: string;
}

export interface IApiResponse<T> {
  success: boolean;
  message: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: T;
}
