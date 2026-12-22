import { getUserSession } from "@/src/services/auth/getUserSession";
import { Badge } from "@/src/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

export default async function DashboardHomePage() {
  const session = await getUserSession();
  const user = session?.user;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Welcome back, {user?.name || "User"}
          </h1>
          <p className="text-sm text-muted-foreground">
            Signed in as {user?.email}
          </p>
        </div>
        {user?.role && <Badge variant="accent">{user.role} DASHBOARD</Badge>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Account Status</CardDescription>
            <CardTitle>Active</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Authenticated via JWT session.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Role Access</CardDescription>
            <CardTitle>{user?.role}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Sidebar menu and API access are enforced server-side.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Next Module</CardDescription>
            <CardTitle>Vehicles &amp; Bookings</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Live database stats and charts will appear here next.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
