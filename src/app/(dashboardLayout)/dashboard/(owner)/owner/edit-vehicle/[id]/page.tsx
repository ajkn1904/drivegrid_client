import { notFound, redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getVehicleById } from "@/src/services/vehicle/vehicleService";
import VehicleForm from "@/src/components/modules/vehicles/VehicleForm";

export const dynamic = "force-dynamic";

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getUserSession();
  const { id } = await params;

  if (!session?.user) {
    redirect(`/login?callbackUrl=/dashboard/owner/edit-vehicle/${id}`);
  }

  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  if (session.user.role !== "ADMIN" && vehicle.ownerId !== session.user.id) {
    redirect("/dashboard/owner/vehicles");
  }

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Edit Vehicle
        </h1>
        <p className="text-sm text-muted-foreground">{vehicle.title}</p>
      </div>
      <VehicleForm
        mode="edit"
        accessToken={session.user.accessToken}
        initialData={vehicle}
      />
    </div>
  );
}
