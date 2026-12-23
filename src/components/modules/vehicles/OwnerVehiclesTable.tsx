"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Car, Loader2, Pencil, PlusCircle, Trash2 } from "lucide-react";
import { IVehicle } from "@/src/types";
import { deleteVehicle, updateVehicle } from "@/src/services/vehicle/vehicleService";
import { formatBDT } from "./VehicleCard";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

interface OwnerVehiclesTableProps {
  vehicles: IVehicle[];
  accessToken: string;
}

export default function OwnerVehiclesTable({
  vehicles,
  accessToken,
}: OwnerVehiclesTableProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleToggleAvailability = async (vehicle: IVehicle) => {
    setBusyId(vehicle.id);
    try {
      await updateVehicle(vehicle.id, accessToken, {
        isAvailable: !vehicle.isAvailable,
      });
      toast.success(
        vehicle.isAvailable ? "Vehicle marked unavailable" : "Vehicle marked available"
      );
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (vehicle: IVehicle) => {
    const confirmed = window.confirm(
      `Delete "${vehicle.title}" (${vehicle.plateNumber})? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(vehicle.id);
    try {
      await deleteVehicle(vehicle.id, accessToken);
      toast.success("Vehicle deleted");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Delete failed");
    } finally {
      setBusyId(null);
    }
  };

  if (vehicles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-background py-16 text-center">
        <Car className="size-10 text-muted-foreground" />
        <h2 className="mt-3 text-base font-semibold text-foreground">No vehicles yet</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your first car or bike to start receiving bookings.
        </p>
        <Button className="mt-4" size="sm" asChild>
          <Link href="/dashboard/owner/create-vehicle">
            <PlusCircle className="size-4" />
            Add vehicle
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vehicle</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Plate</TableHead>
            <TableHead>Price / Day</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((vehicle) => {
            const isBusy = busyId === vehicle.id;
            return (
              <TableRow key={vehicle.id}>
                <TableCell className="font-medium text-foreground">
                  <Link href={`/vehicles/${vehicle.id}`} className="hover:text-primary">
                    {vehicle.title}
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{vehicle.type}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{vehicle.city}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {vehicle.plateNumber}
                </TableCell>
                <TableCell className="font-medium">
                  {formatBDT(vehicle.pricePerDay)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleAvailability(vehicle)}
                      className="cursor-pointer disabled:opacity-50"
                      title="Click to toggle availability"
                    >
                      <Badge variant={vehicle.isAvailable ? "accent" : "secondary"}>
                        {vehicle.isAvailable ? "Available" : "Unavailable"}
                      </Badge>
                    </button>
                    {vehicle.isBooked && <Badge variant="default">Booked</Badge>}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/dashboard/owner/edit-vehicle/${vehicle.id}`}>
                        <Pencil className="size-3.5" />
                        Edit
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => handleDelete(vehicle)}
                    >
                      {isBusy ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="size-3.5" />
                      )}
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
