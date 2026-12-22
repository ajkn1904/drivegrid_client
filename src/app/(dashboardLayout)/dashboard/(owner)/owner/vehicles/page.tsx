import Link from "next/link";
import { redirect } from "next/navigation";
import { PlusCircle } from "lucide-react";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getMyVehicles } from "@/src/services/vehicle/vehicleService";
import OwnerVehiclesTable from "@/src/components/modules/vehicles/OwnerVehiclesTable";
import { Button } from "@/src/components/ui/button";

export const dynamic = "force-dynamic";

export default async function OwnerVehiclesPage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/owner/vehicles");

  const result = await getMyVehicles(session.user.accessToken, { limit: "50" });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            My Vehicles
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage listings, pricing, and availability for your fleet.
          </p>
        </div>
        <Button size="sm" asChild>
          <Link href="/dashboard/owner/create-vehicle">
            <PlusCircle className="size-4" />
            Add vehicle
          </Link>
        </Button>
      </div>

      <OwnerVehiclesTable
        vehicles={result.data}
        accessToken={session.user.accessToken}
      />
    </div>
  );
}
