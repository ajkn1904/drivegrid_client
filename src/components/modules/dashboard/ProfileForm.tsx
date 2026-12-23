"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { IManagedUser, updateMyProfile } from "@/src/services/user/userService";
import ImageUploader from "@/src/components/shared/ImageUploader";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";

const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  phone: z.string().trim().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  profile: IManagedUser;
  accessToken: string;
}

export default function ProfileForm({ profile, accessToken }: ProfileFormProps) {
  const router = useRouter();
  const { update } = useSession();

  const [existingAvatar, setExistingAvatar] = useState<string[]>(
    profile.avatarUrl ? [profile.avatarUrl] : []
  );
  const [newAvatarFiles, setNewAvatarFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profile.name,
      phone: profile.phone || "",
    },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    try {
      const removedExisting =
        Boolean(profile.avatarUrl) &&
        existingAvatar.length === 0 &&
        newAvatarFiles.length === 0;

      const res = await updateMyProfile(
        accessToken,
        {
          name: values.name,
          phone: values.phone || undefined,
          ...(removedExisting ? { removeAvatar: true } : {}),
        },
        newAvatarFiles[0] || null
      );

      setExistingAvatar(res.data.avatarUrl ? [res.data.avatarUrl] : []);
      setNewAvatarFiles([]);

      await update({
        user: {
          name: res.data.name,
          avatarUrl: res.data.avatarUrl,
        },
      });
      toast.success("Profile updated successfully");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Update failed");
    }
  };

  return (
    <Card className="mx-auto w-full max-w-xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Profile Details</CardTitle>
        <Badge variant="accent">{profile.role}</Badge>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <ImageUploader
            label="Profile Photo"
            helperText="Replacing or removing deletes the previous image automatically"
            existingUrls={existingAvatar}
            newFiles={newAvatarFiles}
            onExistingChange={setExistingAvatar}
            onNewFilesChange={setNewAvatarFiles}
            maxFiles={1}
            circular
          />

          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input value={profile.email} disabled />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" {...register("name")} />
            {errors.name && (
              <p className="text-xs font-medium text-primary">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" placeholder="+88017XXXXXXXX" {...register("phone")} />
          </div>

          <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            Save profile
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
