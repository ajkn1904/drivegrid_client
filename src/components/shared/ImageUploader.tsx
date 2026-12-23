"use client";

import { useEffect, useMemo, useRef } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

interface ImageUploaderProps {
  existingUrls: string[];
  newFiles: File[];
  onExistingChange: (urls: string[]) => void;
  onNewFilesChange: (files: File[]) => void;
  maxFiles?: number;
  label?: string;
  helperText?: string;
  circular?: boolean;
}

export default function ImageUploader({
  existingUrls,
  newFiles,
  onExistingChange,
  onNewFilesChange,
  maxFiles = 6,
  label = "Upload Images",
  helperText = "JPG, PNG, WebP or GIF up to 5MB each",
  circular = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const previews = useMemo(
    () => newFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [newFiles]
  );

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  const totalCount = existingUrls.length + newFiles.length;
  const remainingSlots = Math.max(0, maxFiles - totalCount);

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const valid: File[] = [];
    for (const file of Array.from(fileList)) {
      if (!ALLOWED_TYPES.has(file.type)) {
        toast.error(`${file.name} is not a supported image type`);
        continue;
      }
      if (file.size > MAX_BYTES) {
        toast.error(`${file.name} exceeds the 5MB limit`);
        continue;
      }
      valid.push(file);
    }

    if (valid.length === 0) return;

    if (maxFiles === 1) {
      // Replacing single image clears the previous one visually & on save deletes it
      onExistingChange([]);
      onNewFilesChange([valid[0]]);
    } else {
      const next = [...newFiles, ...valid].slice(0, maxFiles - existingUrls.length);
      if (valid.length > remainingSlots) {
        toast.warning(`Maximum ${maxFiles} images allowed`);
      }
      onNewFilesChange(next);
    }

    if (inputRef.current) inputRef.current.value = "";
  };

  const removeExisting = (url: string) => {
    onExistingChange(existingUrls.filter((item) => item !== url));
  };

  const removeNewFile = (idx: number) => {
    onNewFilesChange(newFiles.filter((_, index) => index !== idx));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">
          {totalCount} / {maxFiles}
        </span>
      </div>

      {/* Preview grid */}
      {(existingUrls.length > 0 || previews.length > 0) && (
        <div
          className={cn(
            "flex flex-wrap gap-3",
            circular && "justify-center sm:justify-start"
          )}
        >
          {existingUrls.map((url) => (
            <div
              key={url}
              className={cn(
                "group relative overflow-hidden border border-border bg-secondary",
                circular ? "size-24 rounded-full" : "h-24 w-32 rounded-md"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt="Uploaded preview"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeExisting(url)}
                aria-label="Remove image"
                className="absolute top-1 right-1 flex size-6 cursor-pointer items-center justify-center rounded-full bg-foreground/80 text-background transition-colors hover:bg-primary"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}

          {previews.map((item, index) => (
            <div
              key={item.url}
              className={cn(
                "group relative overflow-hidden border border-primary/50 bg-secondary",
                circular ? "size-24 rounded-full" : "h-24 w-32 rounded-md"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.file.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeNewFile(index)}
                aria-label="Remove selected image"
                className="absolute top-1 right-1 flex size-6 cursor-pointer items-center justify-center rounded-full bg-foreground/80 text-background transition-colors hover:bg-primary"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Click / drop zone */}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple={maxFiles > 1}
        className="hidden"
        onChange={(e) => handleFilesSelected(e.target.files)}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFilesSelected(e.dataTransfer.files);
        }}
        className="flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border bg-secondary/50 px-4 py-6 text-center transition-colors hover:border-primary hover:bg-accent/50"
      >
        <ImagePlus className="size-6 text-primary" />
        <span className="text-sm font-medium text-foreground">
          {maxFiles === 1 && totalCount > 0
            ? "Click to replace image"
            : "Click to upload or drag & drop"}
        </span>
        <span className="text-xs text-muted-foreground">{helperText}</span>
      </button>
    </div>
  );
}
