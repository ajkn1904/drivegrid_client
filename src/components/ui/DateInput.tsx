"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Date input that opens the native calendar picker when clicking anywhere
 * inside the field, not just the tiny calendar icon.
 */
function DateInput({
  className,
  onClick,
  ref,
  ...props
}: React.ComponentProps<"input">) {
  const internalRef = React.useRef<HTMLInputElement | null>(null);

  const assignRef = (node: HTMLInputElement | null) => {
    internalRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLInputElement>) => {
    onClick?.(event);
    try {
      internalRef.current?.showPicker?.();
    } catch {
      // Fallback gracefully on browsers that block programmatic showPicker
    }
  };

  return (
    <input
      ref={assignRef}
      type="date"
      onClick={handleClick}
      data-slot="date-input"
      className={cn(
        "flex h-9 w-full min-w-0 cursor-pointer rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { DateInput };
