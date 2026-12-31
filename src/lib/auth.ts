import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function isAdminAuthenticated(): Promise<boolean> {
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!secret) return false;

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return false;

    try {
        const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
            algorithms: ["HS256"],
        });
        return payload.role === "admin";
    } catch {
        return false;
    }
}
