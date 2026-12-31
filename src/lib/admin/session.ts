import "server-only";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

/**
 * Verifies the `admin_session` cookie (HS256).
 * If your login route already exports a verify helper, call that here instead
 * so signing and verifying can never drift apart.
 */
export async function hasAdminSession(): Promise<boolean> {
  const token = (await cookies()).get("admin_session")?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}
