import type { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/admin/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const styles: Record<Variant, string> = {
  primary: "bg-[var(--fg)] text-[var(--bg)] hover:opacity-85",
  secondary: "border border-[var(--line)] bg-[var(--card)] hover:border-[var(--line-strong)]",
  ghost: "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  icon?: boolean;
}

export function Button({ variant = "secondary", loading, icon, className, children, disabled, type = "button", ...rest }: Props) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40",
        icon ? "size-8" : "h-9 px-3.5",
        styles[variant],
        className,
      )}
      {...rest}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {!(loading && icon) && children}
    </button>
  );
}
