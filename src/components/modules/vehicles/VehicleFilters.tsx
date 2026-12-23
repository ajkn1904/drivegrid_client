"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState, useTransition } from "react";
import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

interface VehicleFiltersProps {
  cities: string[];
}

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

export default function VehicleFilters({ cities }: VehicleFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("searchTerm") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [transmission, setTransmission] = useState(searchParams.get("transmission") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(
    searchParams.get("sortBy")
      ? `${searchParams.get("sortBy")}:${searchParams.get("sortOrder") || "desc"}`
      : "createdAt:desc"
  );

  const applyFilters = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (searchTerm.trim()) params.set("searchTerm", searchTerm.trim());
    if (type) params.set("type", type);
    if (city) params.set("city", city);
    if (transmission) params.set("transmission", transmission);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);

    const [sortBy, sortOrder] = sort.split(":");
    if (sortBy && sortBy !== "createdAt") {
      params.set("sortBy", sortBy);
      params.set("sortOrder", sortOrder || "desc");
    } else if (sortOrder === "asc") {
      params.set("sortBy", "createdAt");
      params.set("sortOrder", "asc");
    }

    params.set("page", "1");
    startTransition(() => {
      router.push(`/vehicles?${params.toString()}`, { scroll: false });
    });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setType("");
    setCity("");
    setTransmission("");
    setMinPrice("");
    setMaxPrice("");
    setSort("createdAt:desc");
    startTransition(() => {
      router.push("/vehicles", { scroll: false });
    });
  };

  return (
    <form
      onSubmit={applyFilters}
      className="rounded-lg border border-border bg-background p-4 shadow-xs"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <SlidersHorizontal className="size-4 text-primary" />
          Search &amp; Filter
          {isPending && <Loader2 className="size-3.5 animate-spin text-primary" />}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={isPending}
          onClick={resetFilters}
        >
          <X className="size-3.5" />
          Reset
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative sm:col-span-2 lg:col-span-2">
          <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, brand, model, or city..."
            className="pl-9"
          />
        </div>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={selectClassName}
          aria-label="Vehicle type"
        >
          <option value="">All types</option>
          <option value="CAR">Cars</option>
          <option value="BIKE">Bikes</option>
        </select>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={selectClassName}
          aria-label="City"
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={transmission}
          onChange={(e) => setTransmission(e.target.value)}
          className={selectClassName}
          aria-label="Transmission"
        >
          <option value="">Any transmission</option>
          <option value="AUTOMATIC">Automatic</option>
          <option value="MANUAL">Manual</option>
        </select>

        <Input
          type="number"
          min={0}
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min price / day"
        />

        <Input
          type="number"
          min={0}
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price / day"
        />

        <div className="flex gap-2">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={selectClassName}
            aria-label="Sort by"
          >
            <option value="createdAt:desc">Newest first</option>
            <option value="pricePerDay:asc">Price: Low to High</option>
            <option value="pricePerDay:desc">Price: High to Low</option>
            <option value="avgRating:desc">Top rated</option>
            <option value="year:desc">Newest model year</option>
          </select>
          <Button type="submit" disabled={isPending}>
            {isPending ? <Loader2 className="size-4 animate-spin" /> : "Apply"}
          </Button>
        </div>
      </div>
    </form>
  );
}
