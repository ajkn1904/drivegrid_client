"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Ban, CheckCircle2, Loader2 } from "lucide-react";
import {
  IManagedUser,
  updateUserBlockStatus,
  updateUserRole,
} from "@/src/services/user/userService";
import { TRole } from "@/src/types";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

interface AdminUsersTableProps {
  users: IManagedUser[];
  actingAdminId: string;
  accessToken: string;
}

export default function AdminUsersTable({
  users,
  actingAdminId,
  accessToken,
}: AdminUsersTableProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleRoleChange = async (userId: string, role: TRole) => {
    setBusyId(userId);
    try {
      await updateUserRole(userId, role, accessToken);
      toast.success(`Role updated to ${role}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not change role");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleBlock = async (user: IManagedUser) => {
    setBusyId(user.id);
    try {
      await updateUserBlockStatus(user.id, !user.isBlocked, accessToken);
      toast.success(user.isBlocked ? "User unblocked" : "User blocked");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Activity</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const isSelf = user.id === actingAdminId;
            const isBusy = busyId === user.id;

            return (
              <TableRow key={user.id}>
                <TableCell>
                  <p className="font-medium text-foreground">
                    {user.name} {isSelf && <span className="text-xs text-primary">(You)</span>}
                  </p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{user.authProvider}</Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {user._count?.vehicles ?? 0} vehicles &middot;{" "}
                  {user._count?.customerBookings ?? 0} bookings
                </TableCell>
                <TableCell>
                  <select
                    value={user.role}
                    disabled={isSelf || isBusy}
                    onChange={(e) => handleRoleChange(user.id, e.target.value as TRole)}
                    className="h-8 rounded-md border border-input bg-background px-2 text-xs font-medium text-foreground disabled:opacity-50"
                    aria-label={`Change role for ${user.email}`}
                  >
                    <option value="CUSTOMER">CUSTOMER</option>
                    <option value="OWNER">OWNER</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </TableCell>
                <TableCell>
                  <Badge variant={user.isBlocked ? "dark" : "accent"}>
                    {user.isBlocked ? "Blocked" : "Active"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {!isSelf && (
                    <Button
                      size="sm"
                      variant={user.isBlocked ? "outline" : "ghost"}
                      disabled={isBusy}
                      onClick={() => handleToggleBlock(user)}
                    >
                      {isBusy ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : user.isBlocked ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : (
                        <Ban className="size-3.5" />
                      )}
                      {user.isBlocked ? "Unblock" : "Block"}
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
