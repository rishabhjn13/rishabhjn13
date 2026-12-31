import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { hasAdminSession } from "@/lib/admin/session";

export default async function LoginPage() {
  if (await hasAdminSession()) redirect("/admin");
  return <LoginForm />;
}
