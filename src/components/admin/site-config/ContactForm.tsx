"use client";
import { Plus } from "lucide-react";
import type { Contact, ContactMethod } from "@/lib/admin/types";
import { cn, move } from "@/lib/admin/utils";
import { Button } from "../ui/Button";
import { card } from "../ui/Display";
import { Field, Input, monoLabel } from "../ui/Field";
import { RowActions } from "../ui/RowActions";
import { SectionShell } from "./SectionShell";
import { useSection } from "./useSection";

const META: [keyof Contact["meta"], string][] = [
  ["headline", "Headline"], ["subline", "Subline"], ["availabilityLabel", "Availability label"],
  ["availabilityNote", "Availability note"], ["responseTime", "Response time"],
];
const METHOD: [keyof ContactMethod, string][] = [
  ["label", "Label"], ["value", "Value"], ["href", "Link"], ["icon", "Icon"], ["cta", "Button text"], ["id", "ID"],
];

const emptyMeta = { headline: "", subline: "", availabilityLabel: "", availabilityNote: "", responseTime: "" };

export function ContactForm() {
  const s = useSection("contact", "Contact", (r) => ({ ...r, methods: r.methods ?? [], meta: { ...emptyMeta, ...r.meta } }));
  return (
    <SectionShell ready={!!s.value} {...s}>
      {() => {
        const v = s.value!;
        const setMethods = (methods: ContactMethod[]) => s.setValue({ ...v, methods });
        return (
          <>
            <div className={cn(card, "grid gap-4 p-4 sm:grid-cols-2")}>
              {META.map(([key, label]) => (
                <Field key={key} label={label}><Input value={v.meta[key] ?? ""} onChange={(x) => s.setValue({ ...v, meta: { ...v.meta, [key]: x } })} /></Field>
              ))}
            </div>
            <h3 className={monoLabel}>Contact methods</h3>
            {v.methods.map((m, i) => (
              <div key={i} className={cn(card, "space-y-3 p-4")}>
                <RowActions index={i} length={v.methods.length} onMove={(to) => setMethods(move(v.methods, i, to))} onRemove={() => setMethods(v.methods.filter((_, j) => j !== i))} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {METHOD.map(([key, label]) => (
                    <Field key={key} label={label}><Input required={key === "id" || key === "label"} value={m[key] ?? ""} onChange={(x) => setMethods(v.methods.map((old, j) => (j === i ? { ...old, [key]: x } : old)))} /></Field>
                  ))}
                </div>
              </div>
            ))}
            <Button onClick={() => setMethods([...v.methods, { id: `method-${Date.now()}`, label: "", value: "", href: "", icon: "", cta: "" }])}>
              <Plus className="size-4" />Add method
            </Button>
            <p className="text-xs text-[var(--muted)]">Removed rows are only deleted once you save.</p>
          </>
        );
      }}
    </SectionShell>
  );
}
