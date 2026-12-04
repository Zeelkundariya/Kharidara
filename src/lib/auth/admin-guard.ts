import { auth } from "@/auth";

export async function requireAuthenticatedUser() {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }
  return session.user;
}

export async function requireAdminAccess(): Promise<{
  authorized: boolean;
  status: 200 | 401 | 403;
  reason?: string;
}> {
  const user = await requireAuthenticatedUser();

  if (!user) {
    return {
      authorized: false,
      status: 401,
      reason: "Please sign in to continue.",
    };
  }

  if (user.role !== "ADMIN") {
    return {
      authorized: false,
      status: 403,
      reason: "Access denied. Administrator role is required.",
    };
  }

  return { authorized: true, status: 200 };
}
