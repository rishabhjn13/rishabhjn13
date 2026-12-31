import type { ReactNode } from "react";
import { cn } from "@/lib/admin/utils";
import { Button } from "./Button";

export const card = "rounded-2xl border border-[var(--line)] bg-[var(--card)]";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "green" | "amber" }) {
  const tones = {
    neutral: "border-[var(--line)] text-[var(--muted)]",
    green: "border-emerald-600/25 bg-emerald-500/10 text-emerald-700 dark-text-emerald",
    amber: "border-amber-600/25 bg-amber-500/10 text-amber-700 dark-text-amber",
  };
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 font-[family-name:var(--font-dm-mono)] text-[11px]", tones[tone])}>
      {children}
    </span>
  );
}

export function Skeletons({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-[var(--hover)]" />
      ))}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-[var(--line-strong)] p-10 text-center text-sm text-[var(--muted)]">{children}</div>;
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <Empty>
      <p className="mb-3 text-red-600">{message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </Empty>
  );
}
