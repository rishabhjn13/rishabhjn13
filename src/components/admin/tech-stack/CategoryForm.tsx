"use client";
import { useState } from "react";
import type { TechCategory } from "@/lib/admin/types";
import { Drawer } from "../ui/Drawer";
import { Field, Input, Textarea } from "../ui/Field";

interface Props {
  category: TechCategory | null;
  defaultOrder: number;
  onSave: (payload: object, id?: string) => Promise<boolean>;
  onClose: () => void;
}

export function CategoryForm({ category, defaultOrder, onSave, onClose }: Props) {
  const [initial] = useState(() => ({
    label: category?.label ?? "",
    description: category?.description ?? "",
    order: String(category?.order ?? defaultOrder),
  }));
  const [form, setForm] = useState(initial);
  const set = (key: keyof typeof initial) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = () => {
    const payload = { ...form, order: Number(form.order) || 0 };
    return category ? onSave(payload, category.id) : onSave({ ...payload, items: [] });
  };

  return (
    <Drawer title={category ? "Edit category" : "New category"} dirty={JSON.stringify(form) !== JSON.stringify(initial)} onClose={onClose} onSubmit={submit}>
      <Field label="Label"><Input required value={form.label} onChange={set("label")} /></Field>
      <Field label="Description"><Textarea value={form.description} onChange={set("description")} /></Field>
      <Field label="Sort order"><Input type="number" value={form.order} onChange={set("order")} /></Field>
    </Drawer>
  );
}
