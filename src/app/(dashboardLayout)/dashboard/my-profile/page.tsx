import { redirect } from "next/navigation";
import { getUserSession } from "@/src/services/auth/getUserSession";
import { getMyProfile } from "@/src/services/user/userService";
import ProfileForm from "@/src/components/modules/dashboard/ProfileForm";

export const dynamic = "force-dynamic";

export default async function MyProfilePage() {
  const session = await getUserSession();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard/my-profile");

  const profile = await getMyProfile(session.user.accessToken);

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal contact information and profile photo.
        </p>
      </div>

      <ProfileForm profile={profile} accessToken={session.user.accessToken} />
    </div>
  );
}
