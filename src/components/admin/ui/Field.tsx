import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/admin/utils";

export const control =
  "w-full min-w-0 rounded-lg border border-[var(--line)] bg-[var(--card)] px-3 text-sm outline-none transition placeholder:text-[var(--muted)]/60 hover:border-[var(--line-strong)] focus:border-[var(--fg)]";

export const monoLabel = "font-[family-name:var(--font-dm-mono)] text-[11px] uppercase tracking-wider text-[var(--muted)]";

export function Field({ label, hint, className, children }: { label: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block min-w-0 space-y-1.5", className)}>
      <span className={cn("block", monoLabel)}>{label}</span>
      {children}
      {hint && <span className="block text-xs text-[var(--muted)]">{hint}</span>}
    </label>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  value: string | number;
  onChange: (value: string) => void;
};

export function Input({ value, onChange, className, ...rest }: InputProps) {
  return <input className={cn(control, "h-9", className)} value={value} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> & { onChange: (value: string) => void };

export function Textarea({ onChange, className, ...rest }: TextareaProps) {
  return <textarea rows={3} className={cn(control, "py-2 leading-relaxed", className)} onChange={(e) => onChange(e.target.value)} {...rest} />;
}

type SelectProps<T extends string> = Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange" | "value"> & {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
};

export function Select<T extends string>({ value, options, onChange, className, ...rest }: SelectProps<T>) {
  return (
    <select className={cn(control, "h-9", className)} value={value} onChange={(e) => onChange(e.target.value as T)} {...rest}>
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}
