"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().optional(),
  vehicleType: z.enum(["CAR", "BIKE", "FLEET", "OTHER"]),
  subject: z.string().trim().min(3, "Subject is required").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1500),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      vehicleType: "CAR",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
    toast.success("Message received. We will respond within 24 hours.");
    reset({ vehicleType: "CAR" });
  };

  return (
    <Card className="mx-auto w-full shadow-sm">
      <CardHeader>
        <CardTitle>Send a Message</CardTitle>
        <CardDescription>
          Questions about bookings, fleet hosting, or collaborations? Drop a note below.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-secondary py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
              <CheckCircle2 className="size-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Thank you for reaching out
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Your inquiry has been logged. Anika will get back to you soon.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setSubmitted(false)}
            >
              Send another message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name">Full name</Label>
                <Input id="contact-name" placeholder="Your name" {...register("name")} />
                {errors.name && (
                  <p className="text-xs font-medium text-primary">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs font-medium text-primary">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-phone">Phone (optional)</Label>
                <Input
                  id="contact-phone"
                  placeholder="+8801XXXXXXXXX"
                  {...register("phone")}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-type">Inquiry topic</Label>
                <select
                  id="contact-type"
                  className={selectClassName}
                  {...register("vehicleType")}
                >
                  <option value="CAR">Car Rental</option>
                  <option value="BIKE">Bike Rental</option>
                  <option value="FLEET">Fleet Owner Onboarding</option>
                  <option value="OTHER">Other / Collaboration</option>
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  placeholder="How can we help?"
                  {...register("subject")}
                />
                {errors.subject && (
                  <p className="text-xs font-medium text-primary">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  className="min-h-28"
                  placeholder="Share details about your rental, pickup date, or question..."
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-xs font-medium text-primary">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
              Send Message
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
