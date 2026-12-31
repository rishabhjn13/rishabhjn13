"use client";
import { useState } from "react";
import { ImageOff, Plus } from "lucide-react";
import { move } from "@/lib/admin/utils";
import { Button } from "./Button";
import { Input, monoLabel } from "./Field";
import { RowActions } from "./RowActions";

function Thumb({ src }: { src: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <div className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md border border-[var(--line)] bg-[var(--hover)]">
      {src && failed !== src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-cover" onError={() => setFailed(src)} />
      ) : (
        <ImageOff className="size-4 text-[var(--muted)]" />
      )}
    </div>
  );
}

interface Props {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  preview?: boolean;
}

export function ListEditor({ label, values, onChange, placeholder, preview }: Props) {
  return (
    <div className="space-y-1.5">
      <span className={`block ${monoLabel}`}>{label}</span>
      {values.map((value, i) => (
        <div key={i} className="flex items-center gap-1.5">
          {preview && <Thumb src={value} />}
          <Input aria-label={`${label} ${i + 1}`} value={value} placeholder={placeholder} onChange={(v) => onChange(values.map((x, j) => (j === i ? v : x)))} />
          <RowActions index={i} length={values.length} onMove={(to) => onChange(move(values, i, to))} onRemove={() => onChange(values.filter((_, j) => j !== i))} />
        </div>
      ))}
      <Button onClick={() => onChange([...values, ""])}><Plus className="size-4" />Add</Button>
    </div>
  );
}
