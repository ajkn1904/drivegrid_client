import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getAllVehicles } from "@/src/services/vehicle/vehicleService";
import OwnerVehiclesTable from "@/src/components/modules/vehicles/OwnerVehiclesTable";

export const dynamic = "force-dynamic";

export default async function AdminManageVehiclesPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/admin/manage-vehicles");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const result = await getAllVehicles({ limit: "50" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Manage All Vehicles
        </h1>
        <p className="text-sm text-muted-foreground">
          Moderate availability, edit details, or remove listings platform-wide.
        </p>
      </div>

      <OwnerVehiclesTable
        vehicles={result.data}
        accessToken={session.user.accessToken}
      />
    </div>
  );
}
