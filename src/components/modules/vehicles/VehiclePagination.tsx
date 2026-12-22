"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface VehiclePaginationProps {
  page: number;
  totalPages: number;
  total: number;
  basePath?: string;
}

export default function VehiclePagination({
  page,
  totalPages,
  total,
  basePath = "/vehicles",
}: VehiclePaginationProps) {
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const buildPageUrl = (targetPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(targetPage));
    return `${basePath}?${params.toString()}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
      <p className="text-sm text-muted-foreground">
        Page <span className="font-medium text-foreground">{page}</span> of{" "}
        <span className="font-medium text-foreground">{totalPages}</span> ({total} total)
      </p>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={page <= 1} asChild={page > 1}>
          {page > 1 ? (
            <Link href={buildPageUrl(page - 1)}>
              <ChevronLeft className="size-4" />
              Previous
            </Link>
          ) : (
            <>
              <ChevronLeft className="size-4" />
              Previous
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          asChild={page < totalPages}
        >
          {page < totalPages ? (
            <Link href={buildPageUrl(page + 1)}>
              Next
              <ChevronRight className="size-4" />
            </Link>
          ) : (
            <>
              Next
              <ChevronRight className="size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
