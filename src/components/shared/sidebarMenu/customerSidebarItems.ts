import { ISidebarItem } from "@/src/types";

export const customerSidebarItems: ISidebarItem[] = [
  { title: "Overview", url: "/dashboard", icon: "LayoutDashboard" },
  { title: "My Bookings", url: "/dashboard/customer/my-bookings", icon: "CalendarCheck" },
  { title: "Browse Vehicles", url: "/vehicles", icon: "Car" },
  { title: "My Profile", url: "/dashboard/my-profile", icon: "User" },
];
