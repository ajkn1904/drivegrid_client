import { ISidebarItem } from "@/src/types";

export const adminSidebarItems: ISidebarItem[] = [
  { title: "Overview", url: "/dashboard", icon: "LayoutDashboard" },
  { title: "Manage Users", url: "/dashboard/admin/manage-users", icon: "Users" },
  { title: "Manage Vehicles", url: "/dashboard/admin/manage-vehicles", icon: "Car" },
  { title: "Manage Bookings", url: "/dashboard/admin/manage-bookings", icon: "CalendarCheck" },
  { title: "All Payments", url: "/dashboard/admin/payments", icon: "CreditCard" },
  { title: "My Profile", url: "/dashboard/my-profile", icon: "User" },
];
