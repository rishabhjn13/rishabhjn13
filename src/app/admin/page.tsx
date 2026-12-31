import { redirect } from "next/navigation";
import { Dashboard } from "@/components/admin/Dashboard";
import { hasAdminSession } from "@/lib/admin/session";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await hasAdminSession())) redirect("/admin/login");
  return <Dashboard siteUrl={process.env.NEXT_PUBLIC_SITE_URL || "/"} />;
}
