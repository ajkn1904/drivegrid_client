import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Car,
  Fuel,
  Gauge,
  MapPin,
  ShieldCheck,
  Star,
  User,
  Users,
} from "lucide-react";
import { getVehicleById } from "@/src/services/vehicle/vehicleService";
import { formatBDT } from "@/src/components/modules/vehicles/VehicleCard";
import BookingWidget from "@/src/components/modules/bookings/BookingWidget";
import { Badge } from "@/src/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Separator } from "@/src/components/ui/separator";

export const dynamic = "force-dynamic";

export default async function VehicleDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  const coverImage = vehicle.images?.[0];

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/vehicles"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        Back to vehicles
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary">
            {coverImage ? (
              <Image
                src={coverImage}
                alt={vehicle.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <Car className="size-16" />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="dark">{vehicle.type}</Badge>
              <Badge
                variant={
                  !vehicle.isAvailable
                    ? "secondary"
                    : vehicle.isBooked
                      ? "default"
                      : "accent"
                }
              >
                {!vehicle.isAvailable
                  ? "Currently unavailable"
                  : vehicle.isBooked
                    ? "Booked"
                    : "Available for rent"}
              </Badge>
              <Badge variant="outline">{vehicle.plateNumber}</Badge>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              {vehicle.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-4" />
                {vehicle.address}, {vehicle.city}
              </span>
              <span className="flex items-center gap-1">
                <Star
                  className={
                    vehicle.avgRating > 0
                      ? "size-4 fill-amber-400 text-amber-500"
                      : "size-4 text-amber-500"
                  }
                />
                {vehicle.avgRating > 0
                  ? `${vehicle.avgRating.toFixed(1)} (${vehicle.reviewCount} reviews)`
                  : "No reviews yet"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-secondary p-4">
              <Gauge className="size-4 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">Transmission</p>
              <p className="text-sm font-medium text-foreground">{vehicle.transmission}</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary p-4">
              <Fuel className="size-4 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">Fuel Type</p>
              <p className="text-sm font-medium text-foreground">{vehicle.fuelType}</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary p-4">
              <Users className="size-4 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">Capacity</p>
              <p className="text-sm font-medium text-foreground">{vehicle.seats} seats</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary p-4">
              <Calendar className="size-4 text-primary" />
              <p className="mt-2 text-xs text-muted-foreground">Model Year</p>
              <p className="text-sm font-medium text-foreground">{vehicle.year}</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>About this vehicle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {vehicle.description}
              </p>
              <Separator />
              <div className="grid gap-2 text-sm sm:grid-cols-2">
                <p className="text-muted-foreground">
                  Brand: <span className="font-medium text-foreground">{vehicle.brand}</span>
                </p>
                <p className="text-muted-foreground">
                  Model: <span className="font-medium text-foreground">{vehicle.model}</span>
                </p>
              </div>
            </CardContent>
          </Card>

          {vehicle.bookings && vehicle.bookings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Reserved Date Ranges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {vehicle.bookings.map((range, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-md border border-border bg-secondary px-3 py-2 text-sm"
                  >
                    <span>
                      {new Date(range.startDate).toLocaleDateString()} &rarr;{" "}
                      {new Date(range.endDate).toLocaleDateString()}
                    </span>
                    <Badge variant="outline">{range.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>
                Customer Reviews ({vehicle.reviewCount})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!vehicle.reviews || vehicle.reviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No reviews yet. Complete a trip to share feedback.
                </p>
              ) : (
                <div className="space-y-4">
                  {vehicle.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-md border border-border bg-secondary/50 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-foreground">
                          {review.customer.name}
                        </p>
                        <Badge variant="outline" className="gap-1">
                          <Star className="size-3 fill-amber-400 text-amber-500" />
                          {review.rating} / 5
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {review.comment}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardHeader>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Daily Rate
              </p>
              <CardTitle className="text-3xl">
                {formatBDT(vehicle.pricePerDay)}
                <span className="text-sm font-normal text-muted-foreground"> / day</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" />
                Double-booking prevention verified server-side.
              </p>
              <Separator />
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground">
                  <User className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {vehicle.owner.name}
                  </p>
                  <p className="text-xs text-muted-foreground">Verified Fleet Owner</p>
                </div>
              </div>
              {vehicle.isBooked && vehicle.isAvailable && (
                <p className="rounded-md border border-border bg-secondary px-3 py-2 text-xs text-muted-foreground">
                  Currently booked for active dates. Check reserved ranges to pick other
                  available dates.
                </p>
              )}
              <BookingWidget
                vehicleId={vehicle.id}
                ownerId={vehicle.ownerId}
                pricePerDay={Number(vehicle.pricePerDay)}
                isAvailable={vehicle.isAvailable}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
