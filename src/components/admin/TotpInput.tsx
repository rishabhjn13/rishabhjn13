"use client";
import { useRef } from "react";
import { cn } from "@/lib/admin/utils";
import { control } from "./ui/Field";

export function TotpInput({ value, onChange, invalid }: { value: string; onChange: (v: string) => void; invalid?: boolean }) {
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const focus = (i: number) => boxes.current[Math.max(0, Math.min(5, i))]?.focus();

  /** Handles typing, paste and one-time-code autofill. */
  const write = (index: number, raw: string) => {
    let digits = raw.replace(/\D/g, "");
    if (!digits) return;
    // Typing into a filled box yields "old+new"; keep only the new digit.
    if (digits.length === 2 && value[index]) digits = digits.replace(value[index]!, "");
    const start = digits.length >= 6 ? 0 : Math.min(index, value.length);
    const next = (value.slice(0, start) + digits + value.slice(start + digits.length)).slice(0, 6);
    onChange(next);
    focus(start + digits.length);
  };

  return (
    <div role="group" aria-label="6-digit authentication code" className="grid grid-cols-6 gap-2">
      {Array.from({ length: 6 }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            boxes.current[i] = el;
          }}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          value={value[i] ?? ""}
          onFocus={(e) => e.target.select()}
          onChange={(e) => write(i, e.target.value)}
          onPaste={(e) => {
            e.preventDefault();
            write(i, e.clipboardData.getData("text"));
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              const at = value[i] ? i : i - 1;
              if (at >= 0) onChange(value.slice(0, at) + value.slice(at + 1));
              focus(at);
            }
            if (e.key === "ArrowLeft") focus(i - 1);
            if (e.key === "ArrowRight") focus(i + 1);
          }}
          className={cn(control, "h-12 px-0 text-center font-[family-name:var(--font-dm-mono)] text-lg", invalid && "!border-red-500")}
        />
      ))}
    </div>
  );
}
