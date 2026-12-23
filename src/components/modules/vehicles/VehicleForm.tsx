"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { IVehicle } from "@/src/types";
import {
  TVehicleFormInput,
  TVehicleFormValues,
  vehicleFormSchema,
} from "@/src/zodValidations/vehicle.validation";
import { createVehicle, updateVehicle } from "@/src/services/vehicle/vehicleService";
import ImageUploader from "@/src/components/shared/ImageUploader";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

interface VehicleFormProps {
  mode: "create" | "edit";
  accessToken: string;
  initialData?: IVehicle;
  redirectTo?: string;
}

export default function VehicleForm({
  mode,
  accessToken,
  initialData,
  redirectTo = "/dashboard/owner/vehicles",
}: VehicleFormProps) {
  const router = useRouter();
  const [existingUrls, setExistingUrls] = useState<string[]>(initialData?.images || []);
  const [newFiles, setNewFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TVehicleFormInput, unknown, TVehicleFormValues>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          brand: initialData.brand,
          model: initialData.model,
          year: initialData.year,
          type: initialData.type,
          transmission: initialData.transmission,
          fuelType: initialData.fuelType,
          seats: initialData.seats,
          city: initialData.city,
          address: initialData.address,
          pricePerDay: Number(initialData.pricePerDay),
          plateNumber: initialData.plateNumber,
          description: initialData.description,
          isAvailable: initialData.isAvailable,
        }
      : {
          type: "CAR",
          transmission: "AUTOMATIC",
          fuelType: "PETROL",
          seats: 5,
          year: new Date().getFullYear(),
          isAvailable: true,
        },
  });

  const onSubmit = async (values: TVehicleFormValues) => {
    const payload = {
      title: values.title,
      brand: values.brand,
      model: values.model,
      year: values.year,
      type: values.type,
      transmission: values.transmission,
      fuelType: values.fuelType,
      seats: values.seats,
      city: values.city,
      address: values.address,
      pricePerDay: values.pricePerDay,
      plateNumber: values.plateNumber.toUpperCase(),
      description: values.description,
      images: existingUrls,
      isAvailable: values.isAvailable,
    };

    try {
      if (mode === "create") {
        await createVehicle(accessToken, payload, newFiles);
        toast.success("Vehicle added to your fleet");
      } else if (initialData) {
        await updateVehicle(initialData.id, accessToken, payload, newFiles);
        toast.success("Vehicle updated successfully");
      }

      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save vehicle");
    }
  };

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-sm">
      <CardHeader>
        <CardTitle>{mode === "create" ? "Add New Vehicle" : "Edit Vehicle"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <ImageUploader
            label="Vehicle Photos"
            helperText="Upload up to 6 photos (JPG, PNG, WebP or GIF, max 5MB each). Removed photos are deleted automatically."
            existingUrls={existingUrls}
            newFiles={newFiles}
            onExistingChange={setExistingUrls}
            onNewFilesChange={setNewFiles}
            maxFiles={6}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="title">Listing title</Label>
              <Input
                id="title"
                placeholder="Toyota Corolla Axio Hybrid"
                {...register("title")}
              />
              {errors.title && (
                <p className="text-xs font-medium text-primary">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input id="brand" placeholder="Toyota" {...register("brand")} />
              {errors.brand && (
                <p className="text-xs font-medium text-primary">{errors.brand.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input id="model" placeholder="Corolla Axio" {...register("model")} />
              {errors.model && (
                <p className="text-xs font-medium text-primary">{errors.model.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <select id="type" className={selectClassName} {...register("type")}>
                <option value="CAR">Car</option>
                <option value="BIKE">Bike</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year">Model year</Label>
              <Input id="year" type="number" {...register("year")} />
              {errors.year && (
                <p className="text-xs font-medium text-primary">{errors.year.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="transmission">Transmission</Label>
              <select
                id="transmission"
                className={selectClassName}
                {...register("transmission")}
              >
                <option value="AUTOMATIC">Automatic</option>
                <option value="MANUAL">Manual</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fuelType">Fuel type</Label>
              <select id="fuelType" className={selectClassName} {...register("fuelType")}>
                <option value="PETROL">Petrol</option>
                <option value="DIESEL">Diesel</option>
                <option value="HYBRID">Hybrid</option>
                <option value="ELECTRIC">Electric</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seats">Seats</Label>
              <Input id="seats" type="number" min={1} max={20} {...register("seats")} />
              {errors.seats && (
                <p className="text-xs font-medium text-primary">{errors.seats.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricePerDay">Price per day (BDT)</Label>
              <Input id="pricePerDay" type="number" min={1} {...register("pricePerDay")} />
              {errors.pricePerDay && (
                <p className="text-xs font-medium text-primary">
                  {errors.pricePerDay.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="plateNumber">Plate number</Label>
              <Input
                id="plateNumber"
                placeholder="DHK-GA-11-2024"
                {...register("plateNumber")}
              />
              {errors.plateNumber && (
                <p className="text-xs font-medium text-primary">
                  {errors.plateNumber.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" placeholder="Dhaka" {...register("city")} />
              {errors.city && (
                <p className="text-xs font-medium text-primary">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address">Pickup address</Label>
              <Input
                id="address"
                placeholder="Banani Road 11, Dhaka"
                {...register("address")}
              />
              {errors.address && (
                <p className="text-xs font-medium text-primary">{errors.address.message}</p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe vehicle condition, included items, and pickup instructions..."
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs font-medium text-primary">
                  {errors.description.message}
                </p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-foreground sm:col-span-2">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                {...register("isAvailable")}
              />
              Available for booking
            </label>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {mode === "create" ? "Create vehicle" : "Save changes"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
