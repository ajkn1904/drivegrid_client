import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import VehicleForm from "@/src/components/modules/vehicles/VehicleForm";

export default async function CreateVehiclePage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/owner/create-vehicle");

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          List a Vehicle
        </h1>
        <p className="text-sm text-muted-foreground">
          Provide accurate specifications and upload photos for renters.
        </p>
      </div>
      <VehicleForm mode="create" accessToken={session.user.accessToken} />
    </div>
  );
}
