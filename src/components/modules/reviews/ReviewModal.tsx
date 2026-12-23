"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Star } from "lucide-react";
import { createReview } from "@/src/services/review/reviewService";
import { Button } from "@/src/components/ui/button";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { cn } from "@/lib/utils";

const reviewSchema = z.object({
  rating: z.number().int().min(1, "Select a rating").max(5),
  comment: z
    .string()
    .trim()
    .min(5, "Write at least 5 characters")
    .max(600, "Comment must be under 600 characters"),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface ReviewModalProps {
  bookingId: string;
  vehicleTitle: string;
  accessToken: string;
}

export default function ReviewModal({
  bookingId,
  vehicleTitle,
  accessToken,
}: ReviewModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
      comment: "",
    },
  });

  const selectedRating = useWatch({ control, name: "rating" });

  const onSubmit = async (values: ReviewFormValues) => {
    try {
      await createReview(accessToken, {
        bookingId,
        rating: values.rating,
        comment: values.comment,
      });
      toast.success("Review submitted. Thank you!");
      setOpen(false);
      reset({ rating: 5, comment: "" });
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit review");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Star className="size-3.5 text-amber-500" />
          Review
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rate Your Trip</DialogTitle>
          <DialogDescription>
            Share your experience with <span className="font-medium text-foreground">{vehicleTitle}</span>.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Rating</Label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setValue("rating", value, { shouldValidate: true })}
                  aria-label={`Rate ${value} out of 5`}
                  className={cn(
                    "flex size-9 cursor-pointer items-center justify-center rounded-md border transition-colors",
                    value <= selectedRating
                      ? "border-amber-400 bg-amber-50 text-amber-500 dark:bg-amber-950/30"
                      : "border-border bg-background text-muted-foreground hover:border-amber-300 hover:text-amber-500"
                  )}
                >
                  <Star
                    className={cn(
                      "size-4",
                      value <= selectedRating
                        ? "fill-amber-400 text-amber-500"
                        : "text-muted-foreground"
                    )}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-medium text-muted-foreground">
                {selectedRating} / 5
              </span>
            </div>
            {errors.rating && (
              <p className="text-xs font-medium text-primary">{errors.rating.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`review-comment-${bookingId}`}>Comment</Label>
            <Textarea
              id={`review-comment-${bookingId}`}
              placeholder="How was the vehicle condition, pickup, and ride quality?"
              {...register("comment")}
            />
            {errors.comment && (
              <p className="text-xs font-medium text-primary">{errors.comment.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              Submit review
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
