"use client";
import { Button } from "../ui/Button";
import { Field, Input, Textarea } from "../ui/Field";
import { SectionShell } from "./SectionShell";
import { StatusCardPreview } from "./StatusCardPreview";
import { useSection } from "./useSection";

export function StatusCardForm() {
  const s = useSection("status_card", "Status card", (r) => ({ ...r, label: r.label ?? "", title: r.title ?? "", description: r.description ?? "" }));
  return (
    <SectionShell ready={!!s.value} {...s}>
      {() => {
        const v = s.value!;
        return (
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex gap-2">
                {["Latest shipped", "Currently building"].map((label) => (
                  <Button key={label} aria-pressed={v.label === label} onClick={() => s.setValue({ ...v, label })}>{label}</Button>
                ))}
              </div>
              <Field label="Label"><Input value={v.label} onChange={(label) => s.setValue({ ...v, label })} /></Field>
              <Field label="Title"><Input value={v.title} onChange={(title) => s.setValue({ ...v, title })} /></Field>
              <Field label="Description"><Textarea value={v.description} onChange={(description) => s.setValue({ ...v, description })} /></Field>
            </div>
            <StatusCardPreview value={v} />
          </div>
        );
      }}
    </SectionShell>
  );
}
