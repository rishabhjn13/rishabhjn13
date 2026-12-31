import type { StatusCard } from "@/lib/admin/types";
import { card } from "../ui/Display";

/** Swap this markup for your portfolio's real card component for a pixel-exact preview. */
export function StatusCardPreview({ value }: { value: StatusCard }) {
  return (
    <div className={`${card} max-w-sm p-5`}>
      <p className="flex items-center gap-2 font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-widest text-[var(--muted)]">
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
        {value.label || "Label"}
      </p>
      <p className="mt-3 break-words text-lg font-semibold tracking-tight">{value.title || "Title"}</p>
      <p className="mt-1 break-words text-sm leading-relaxed text-[var(--muted)]">{value.description || "Description"}</p>
    </div>
  );
}
