"use client";
import { useState } from "react";
import type { Proficiency, TechItem } from "@/lib/admin/types";
import { cn } from "@/lib/admin/utils";
import { Button } from "../ui/Button";
import { Field, Input, Select } from "../ui/Field";

const LEVELS: readonly Proficiency[] = ["Expert", "Advanced", "Intermediate", "Learning"];

export function ItemEditor({ item, onSave, onCancel }: { item?: TechItem; onSave: (item: TechItem) => Promise<unknown>; onCancel: () => void }) {
  const [form, setForm] = useState<TechItem>(item ?? { name: "", icon: "", proficiency: "Intermediate", years: 1, note: "" });
  const [years, setYears] = useState(String(form.years));
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof TechItem>(key: K) => (value: TechItem[K]) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <form
      className="admin-pop mt-2 space-y-3 rounded-xl border border-[var(--line)] p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await onSave({ ...form, name: form.name.trim(), years: Number(years) || 0 });
        setBusy(false);
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name"><Input required autoFocus value={form.name} onChange={set("name")} /></Field>
        <div className="flex items-end gap-2">
          <i aria-hidden className={cn(form.icon, "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--line)] text-xl")} />
          <Field label="Devicon class" className="flex-1"><Input value={form.icon} onChange={set("icon")} placeholder="devicon-react-original colored" /></Field>
        </div>
        <Field label="Proficiency"><Select value={form.proficiency} options={LEVELS} onChange={set("proficiency")} /></Field>
        <Field label="Years"><Input type="number" min={0} step="any" value={years} onChange={setYears} /></Field>
      </div>
      <Field label="Note (optional)"><Input value={form.note ?? ""} onChange={set("note")} /></Field>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel} disabled={busy}>Cancel</Button>
        <Button type="submit" variant="primary" loading={busy}>Save item</Button>
      </div>
    </form>
  );
}
