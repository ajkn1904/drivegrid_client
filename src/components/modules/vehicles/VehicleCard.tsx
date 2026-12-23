import Link from "next/link";
import Image from "next/image";
import { Car, Fuel, Gauge, MapPin, Star, Users } from "lucide-react";
import { IVehicle } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardFooter } from "@/src/components/ui/card";

export function formatBDT(value: string | number): string {
  const num = Number(value);
  return `৳${Number.isFinite(num) ? num.toLocaleString("en-BD") : "0"}`;
}

export default function VehicleCard({ vehicle }: { vehicle: IVehicle }) {
  const coverImage = vehicle.images?.[0];

  return (
    <Card className="group overflow-hidden py-0 transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={vehicle.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <Car className="size-10" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="dark">{vehicle.type}</Badge>
          {!vehicle.isAvailable ? (
            <Badge variant="secondary">Unavailable</Badge>
          ) : (
            vehicle.isBooked && <Badge variant="default">Booked</Badge>
          )}
        </div>
      </div>

      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-foreground">
              {vehicle.title}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3.5 shrink-0" />
              <span className="truncate">
                {vehicle.city} &middot; {vehicle.year}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-foreground">
            <Star
              className={
                vehicle.avgRating > 0
                  ? "size-3.5 fill-amber-400 text-amber-500"
                  : "size-3.5 text-amber-500"
              }
            />
            <span>{vehicle.avgRating > 0 ? vehicle.avgRating.toFixed(1) : "New"}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Gauge className="size-3.5" />
            {vehicle.transmission === "AUTOMATIC" ? "Auto" : "Manual"}
          </span>
          <span className="flex items-center gap-1">
            <Fuel className="size-3.5" />
            {vehicle.fuelType.charAt(0) + vehicle.fuelType.slice(1).toLowerCase()}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3.5" />
            {vehicle.seats} seats
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-border bg-secondary/50 px-5 py-3.5">
        <div>
          <span className="text-lg font-semibold text-foreground">
            {formatBDT(vehicle.pricePerDay)}
          </span>
          <span className="text-xs text-muted-foreground"> / day</span>
        </div>
        <Button size="sm" asChild>
          <Link href={`/vehicles/${vehicle.id}`}>View details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
