"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface VehiclePaginationProps {
  page: number;
  totalPages: number;
  total: number;
  basePath?: string;
}

/**
 * Generates compact page list such as: [1, 2, 3, "...", 10]
 * or [1, "...", 4, 5, 6, "...", 10].
 */
function getPaginationRange(
  current: number,
  totalPages: number
): Array<number | "..."> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const range: Array<number | "..."> = [];
  const left = Math.max(2, current - 1);
  const right = Math.min(totalPages - 1, current + 1);

  range.push(1);

  if (left > 2) {
    range.push("...");
  }

  for (let i = left; i <= right; i += 1) {
    range.push(i);
  }

  if (right < totalPages - 1) {
    range.push("...");
  }

  range.push(totalPages);
  return range;
}

export default function VehiclePagination({
  page,
  totalPages,
  total,
  basePath = "/vehicles",
}: VehiclePaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  if (totalPages <= 1) return null;

  const navigateToPage = (targetPage: number) => {
    if (targetPage < 1 || targetPage > totalPages || targetPage === page) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(targetPage));
    startTransition(() => {
      router.push(`${basePath}?${params.toString()}`, { scroll: true });
    });
  };

  const pages = getPaginationRange(page, totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>
          Page <span className="font-medium text-foreground">{page}</span> of{" "}
          <span className="font-medium text-foreground">{totalPages}</span> ({total} total)
        </span>
        {isPending && <Loader2 className="size-3.5 animate-spin text-primary" />}
      </p>

      <nav className="flex flex-wrap items-center gap-1.5" aria-label="Pagination">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page <= 1 || isPending}
          onClick={() => navigateToPage(page - 1)}
        >
          <ChevronLeft className="size-4" />
          Prev
        </Button>

        {pages.map((entry, idx) =>
          entry === "..." ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 text-sm text-muted-foreground select-none"
            >
              ...
            </span>
          ) : (
            <Button
              key={entry}
              type="button"
              size="sm"
              variant={entry === page ? "default" : "outline"}
              disabled={isPending}
              aria-current={entry === page ? "page" : undefined}
              onClick={() => navigateToPage(entry)}
              className="min-w-9 px-2.5"
            >
              {entry}
            </Button>
          )
        )}

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page >= totalPages || isPending}
          onClick={() => navigateToPage(page + 1)}
        >
          Next
          <ChevronRight className="size-4" />
        </Button>
      </nav>
    </div>
  );
}
