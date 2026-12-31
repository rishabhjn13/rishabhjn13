"use client";
import { Plus } from "lucide-react";
import type { Footer } from "@/lib/admin/types";
import { cn, move } from "@/lib/admin/utils";
import { Button } from "../ui/Button";
import { card } from "../ui/Display";
import { Field, Input, monoLabel } from "../ui/Field";
import { RowActions } from "../ui/RowActions";
import { SectionShell } from "./SectionShell";
import { useSection } from "./useSection";

type Column = Footer["columns"][number];

const META: [keyof Footer["meta"], string][] = [
  ["tagline", "Tagline"], ["copyright", "Copyright"], ["statusLabel", "Status label"], ["madeWith", "Made with"],
];
const emptyMeta = { tagline: "", copyright: "", statusLabel: "", madeWith: "" };

export function FooterForm() {
  const s = useSection("footer", "Footer", (r) => ({
    ...r,
    columns: (r.columns ?? []).map((c: Partial<Column>) => ({ ...c, heading: c.heading ?? "", links: c.links ?? [] })),
    meta: { ...emptyMeta, ...r.meta },
  }));

  return (
    <SectionShell ready={!!s.value} {...s}>
      {() => {
        const v = s.value!;
        const setColumns = (columns: Column[]) => s.setValue({ ...v, columns });
        const patch = (i: number, next: Partial<Column>) => setColumns(v.columns.map((c, j) => (j === i ? { ...c, ...next } : c)));
        return (
          <>
            <div className={cn(card, "grid gap-4 p-4 sm:grid-cols-2")}>
              {META.map(([key, label]) => (
                <Field key={key} label={label}><Input value={v.meta[key] ?? ""} onChange={(x) => s.setValue({ ...v, meta: { ...v.meta, [key]: x } })} /></Field>
              ))}
            </div>
            <h3 className={monoLabel}>Link columns</h3>
            {v.columns.map((column, i) => (
              <div key={i} className={cn(card, "space-y-3 p-4")}>
                <div className="flex items-end gap-2">
                  <Field label="Heading" className="flex-1"><Input required value={column.heading} onChange={(heading) => patch(i, { heading })} /></Field>
                  <RowActions index={i} length={v.columns.length} onMove={(to) => setColumns(move(v.columns, i, to))} onRemove={() => setColumns(v.columns.filter((_, j) => j !== i))} />
                </div>
                {column.links.map((link, k) => (
                  <div key={k} className="flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3">
                    <Input required aria-label="Link label" placeholder="Label" className="flex-1 basis-32" value={link.label} onChange={(label) => patch(i, { links: column.links.map((l, j) => (j === k ? { ...l, label } : l)) })} />
                    <Input required aria-label="Link URL" placeholder="URL" className="flex-[2] basis-40" value={link.href} onChange={(href) => patch(i, { links: column.links.map((l, j) => (j === k ? { ...l, href } : l)) })} />
                    <div className="ml-auto">
                      <RowActions index={k} length={column.links.length} onMove={(to) => patch(i, { links: move(column.links, k, to) })} onRemove={() => patch(i, { links: column.links.filter((_, j) => j !== k) })} />
                    </div>
                  </div>
                ))}
                <Button onClick={() => patch(i, { links: [...column.links, { label: "", href: "" }] })}><Plus className="size-4" />Add link</Button>
              </div>
            ))}
            <Button onClick={() => setColumns([...v.columns, { heading: "", links: [] }])}><Plus className="size-4" />Add column</Button>
            <p className="text-xs text-[var(--muted)]">Removed rows are only deleted once you save.</p>
          </>
        );
      }}
    </SectionShell>
  );
}
