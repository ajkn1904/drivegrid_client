"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import {
  Briefcase,
  Loader2,
  Shield,
  User,
} from "lucide-react";
import { loginSchema, TLoginFormValues } from "@/src/zodValidations/auth.validation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { PasswordInput } from "@/src/components/ui/PasswordInput";
import { Label } from "@/src/components/ui/label";
import { Separator } from "@/src/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { cn } from "@/lib/utils";

const DEMO_ACCOUNTS = [
  {
    key: "CUSTOMER",
    label: "Customer",
    email: "customer@drivegrid.com",
    password: "Customer@1234",
    icon: User,
  },
  {
    key: "OWNER",
    label: "Owner",
    email: "owner@drivegrid.com",
    password: "Owner@1234",
    icon: Briefcase,
  },
  {
    key: "ADMIN",
    label: "Admin",
    email: "admin@drivegrid.com",
    password: "Admin@1234",
    icon: Shield,
  },
] as const;

export default function LoginForm() {
  const searchParams = useSearchParams();
  const rawCallbackUrl = searchParams.get("callbackUrl");
  const hasExplicitCallback =
    Boolean(rawCallbackUrl) &&
    rawCallbackUrl!.startsWith("/") &&
    !rawCallbackUrl!.startsWith("//") &&
    !rawCallbackUrl!.startsWith("/login") &&
    !rawCallbackUrl!.startsWith("/register");
  const callbackUrl = hasExplicitCallback ? rawCallbackUrl! : "/dashboard";
  const authError = searchParams.get("error");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<TLoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (authError) {
      toast.error(decodeURIComponent(authError));
    }
  }, [authError]);

  const handleDemoFill = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setValue("email", account.email, { shouldValidate: true });
    setValue("password", account.password, { shouldValidate: true });
    clearErrors();
    setActiveDemo(account.key);
    toast.success(`${account.label} demo credentials loaded`);
  };

  const onSubmit = async (values: TLoginFormValues) => {
    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl,
    });

    if (res?.error) {
      toast.error(res.error);
      return;
    }

    toast.success("Signed in successfully");
    window.location.assign(callbackUrl);
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    await signIn("google", { callbackUrl });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <Card className="border-border/80 bg-background/95 shadow-2xl backdrop-blur-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl tracking-tight">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to access your rentals, fleet, or admin dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs font-medium text-primary">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-11"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs font-medium text-primary">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">OR</span>
            <Separator className="flex-1" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            disabled={googleLoading}
            onClick={handleGoogleLogin}
          >
            {googleLoading && <Loader2 className="size-4 animate-spin" />}
            Continue with Google
          </Button>

          <div className="space-y-2.5 rounded-lg border border-border bg-secondary/80 p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
                Quick Demo Login
              </p>
              <span className="text-[11px] text-muted-foreground">Click to fill</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map((account) => {
                const Icon = account.icon;
                const isSelected = activeDemo === account.key;
                return (
                  <motion.button
                    key={account.key}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleDemoFill(account)}
                    className={cn(
                      "flex h-18 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border bg-background p-2 text-xs font-medium transition-colors",
                      isSelected
                        ? "border-primary bg-accent text-primary ring-1 ring-primary"
                        : "border-border text-foreground hover:border-primary/50 hover:bg-accent/60"
                    )}
                  >
                    <Icon className="size-4 text-primary" />
                    <span>{account.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-center text-sm text-muted-foreground">
          New to DriveGrid?&nbsp;
          <Link
            href={
              hasExplicitCallback
                ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/register"
            }
            className="font-medium text-primary hover:underline"
          >
            Create an account
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
