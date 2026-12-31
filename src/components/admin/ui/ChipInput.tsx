"use client";
import { useState } from "react";
import { X } from "lucide-react";
import { monoLabel } from "./Field";

/** Enter or comma adds a chip; Backspace on an empty input removes the last one. */
export function ChipInput({ label, values, onChange }: { label: string; values: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = (raw: string) => {
    const incoming = raw.split(",").map((s) => s.trim()).filter(Boolean);
    if (incoming.length) onChange([...new Set([...values, ...incoming])]);
    setDraft("");
  };

  return (
    <div className="space-y-1.5">
      <span className={`block ${monoLabel}`}>{label}</span>
      <div className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--card)] p-1.5 focus-within:border-[var(--fg)]">
        {values.map((v) => (
          <span key={v} className="flex items-center gap-1 rounded-md bg-[var(--hover)] px-2 py-1 font-[family-name:var(--font-dm-mono)] text-xs">
            {v}
            <button type="button" aria-label={`Remove ${v}`} onClick={() => onChange(values.filter((x) => x !== v))}>
              <X className="size-3" />
            </button>
          </span>
        ))}
        <input
          aria-label={label}
          className="min-w-24 flex-1 bg-transparent px-1.5 text-sm outline-none"
          placeholder="Type, then Enter"
          value={draft}
          onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setDraft(e.target.value))}
          onBlur={() => add(draft)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              add(draft);
            }
            if (e.key === "Backspace" && !draft) onChange(values.slice(0, -1));
          }}
        />
      </div>
    </div>
  );
}
