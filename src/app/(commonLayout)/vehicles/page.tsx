import { Suspense } from "react";
import { Car } from "lucide-react";
import { getAllVehicles, getVehicleCities } from "@/src/services/vehicle/vehicleService";
import { IVehicleQueryParams } from "@/src/types";
import PageBanner from "@/src/components/shared/PageBanner";
import {
  StaggerContainer,
  StaggerItem,
} from "@/src/components/shared/MotionPrimitives";
import VehicleCard from "@/src/components/modules/vehicles/VehicleCard";
import VehicleFilters from "@/src/components/modules/vehicles/VehicleFilters";
import VehiclePagination from "@/src/components/modules/vehicles/VehiclePagination";

export const dynamic = "force-dynamic";

export default async function VehiclesPage({
  searchParams,
}: {
  searchParams: Promise<IVehicleQueryParams>;
}) {
  const params = await searchParams;
  const cities = await getVehicleCities();

  let errorMessage: string | null = null;
  let vehiclesResult: Awaited<ReturnType<typeof getAllVehicles>> | null = null;

  try {
    vehiclesResult = await getAllVehicles({
      ...params,
      limit: params.limit || "6",
    });
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load vehicles right now.";
  }

  const vehicles = vehiclesResult?.data || [];
  const meta = vehiclesResult?.meta;
  const queryKey = JSON.stringify(params);

  return (
    <div>
      <PageBanner
        eyebrow="Live Inventory"
        title="Browse Vehicles"
        description="Verified cars and bikes across major cities with transparent daily rates, live availability, and server-side filtering."
        imageUrl="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Row of modern rental vehicles"
      />

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={<div className="h-32 animate-pulse rounded-lg bg-secondary" />}
        >
          <VehicleFilters key={queryKey} cities={cities} />
        </Suspense>

        {errorMessage ? (
          <div className="rounded-lg border border-border bg-secondary p-8 text-center">
            <p className="text-sm font-medium text-foreground">Unable to load vehicles</p>
            <p className="mt-1 text-xs text-muted-foreground">{errorMessage}</p>
          </div>
        ) : vehicles.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-secondary py-16 text-center">
            <Car className="size-10 text-muted-foreground" />
            <h2 className="mt-3 text-base font-semibold text-foreground">
              No vehicles match your filters
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing a filter or searching a different city.
            </p>
          </div>
        ) : (
          <>
            <StaggerContainer
              key={queryKey}
              animateOnMount
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {vehicles.map((vehicle) => (
                <StaggerItem key={vehicle.id}>
                  <VehicleCard vehicle={vehicle} />
                </StaggerItem>
              ))}
            </StaggerContainer>

            {meta && (
              <Suspense fallback={null}>
                <VehiclePagination
                  page={meta.page}
                  totalPages={meta.totalPages}
                  total={meta.total}
                />
              </Suspense>
            )}
          </>
        )}
      </section>
    </div>
  );
}
