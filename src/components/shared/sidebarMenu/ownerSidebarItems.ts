import { ISidebarItem } from "@/src/types";

export const ownerSidebarItems: ISidebarItem[] = [
  { title: "Overview", url: "/dashboard", icon: "LayoutDashboard" },
  { title: "My Vehicles", url: "/dashboard/owner/vehicles", icon: "Car" },
  { title: "Add Vehicle", url: "/dashboard/owner/create-vehicle", icon: "PlusCircle" },
  { title: "Rental Requests", url: "/dashboard/owner/bookings", icon: "CalendarCheck" },
  { title: "My Profile", url: "/dashboard/my-profile", icon: "User" },
];
