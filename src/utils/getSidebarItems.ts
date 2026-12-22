import { ISidebarItem, role, TRole } from "@/src/types";
import { adminSidebarItems } from "@/src/components/shared/sidebarMenu/adminSidebarItems";
import { ownerSidebarItems } from "@/src/components/shared/sidebarMenu/ownerSidebarItems";
import { customerSidebarItems } from "@/src/components/shared/sidebarMenu/customerSidebarItems";

export const getSidebarItems = (userRole?: TRole): ISidebarItem[] => {
  switch (userRole) {
    case role.ADMIN:
      return adminSidebarItems;
    case role.OWNER:
      return ownerSidebarItems;
    case role.CUSTOMER:
      return customerSidebarItems;
    default:
      return [];
  }
};
