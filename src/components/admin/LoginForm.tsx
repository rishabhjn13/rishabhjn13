"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";
import { api, ApiError, errorMessage } from "@/lib/admin/api";
import { cn } from "@/lib/admin/utils";
import { Button } from "./ui/Button";
import { control, monoLabel } from "./ui/Field";
import { card } from "./ui/Display";
import { TotpInput } from "./TotpInput";

type LoginError = { field: "password" | "code" | "form"; message: string };

function toLoginError(e: unknown): LoginError {
  const message = errorMessage(e);
  const status = e instanceof ApiError ? e.status : 0;
  if (status === 429) return { field: "form", message: "Too many attempts. Wait a moment, then retry." };
  if (status === 400 || status === 401 || status === 403) {
    const wrongCode = /totp|code|2fa|otp/i.test(message);
    const wrongPassword = /password/i.test(message);
    if (wrongCode && !wrongPassword) return { field: "code", message: "Invalid 2FA code. Try the latest one." };
    if (wrongPassword && !wrongCode) return { field: "password", message: "Wrong password." };
    return { field: "form", message: "Wrong password or 2FA code." };
  }
  return { field: "form", message };
}

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<LoginError | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api("/api/admin/login", "POST", { password, totpCode });
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      const next = toLoginError(err);
      setError(next);
      if (next.field !== "password") setTotpCode("");
      setBusy(false);
    }
  };

  const fieldError = (field: LoginError["field"]) =>
    error?.field === field && <p role="alert" className="text-xs text-red-600">{error.message}</p>;

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <form onSubmit={submit} className={cn(card, "admin-pop w-full max-w-sm space-y-5 p-6 shadow-sm sm:p-8")}>
        <div>
          <Lock className="mb-4 size-5" />
          <h1 className="text-xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">Password and authenticator code.</p>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="password" className={cn("block", monoLabel)}>Password</label>
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              autoFocus
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={cn(control, "h-11 pr-11", error?.field === "password" && "!border-red-500")}
            />
            <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-[var(--muted)]">
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {fieldError("password")}
        </div>
        <div className="space-y-1.5">
          <span className={cn("block", monoLabel)}>Authentication code</span>
          <TotpInput value={totpCode} onChange={setTotpCode} invalid={error?.field === "code"} />
          {fieldError("code")}
        </div>
        {fieldError("form")}
        <Button type="submit" variant="primary" loading={busy} disabled={!password || totpCode.length !== 6} className="h-11 w-full">
          Sign in
        </Button>
      </form>
    </main>
  );
}
