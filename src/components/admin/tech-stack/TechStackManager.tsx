"use client";
import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { TechCategory, TechItem } from "@/lib/admin/types";
import type { Collection } from "@/lib/admin/useCollection";
import { cn, move, nextOrder } from "@/lib/admin/utils";
import type { ManagerProps } from "../projects/ProjectsManager";
import { Button } from "../ui/Button";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { Badge, card, Empty, LoadError, Skeletons } from "../ui/Display";
import { RowActions } from "../ui/RowActions";
import { CategoryForm } from "./CategoryForm";
import { ItemEditor } from "./ItemEditor";

export function TechStackManager({ store, createNow, onCreateHandled }: ManagerProps & { store: Collection<TechCategory> }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [categoryForm, setCategoryForm] = useState<TechCategory | "new" | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<TechCategory | null>(null);
  const [editingItem, setEditingItem] = useState<number | "new" | null>(null);
  const [deletingItem, setDeletingItem] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (createNow && !store.loading) {
      setCategoryForm("new");
      onCreateHandled();
    }
  }, [createNow, store.loading, onCreateHandled]);

  const categories = [...store.data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const active = categories.find((c) => c.id === activeId) ?? categories[0];
  const items = active?.items ?? [];

  /** Items live inside the category document, so every item change PATCHes the array. */
  const saveItems = async (next: TechItem[]) => {
    if (!active) return false;
    setSaving(true);
    const ok = await store.save({ items: next }, active.id);
    setSaving(false);
    return ok;
  };

  if (store.loading) return <Skeletons />;
  if (store.error) return <LoadError message={store.error} onRetry={store.reload} />;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === active?.id}
            disabled={saving}
            onClick={() => {
              setActiveId(c.id);
              setEditingItem(null);
            }}
            className={cn("h-9 rounded-full border px-4 text-sm transition", c.id === active?.id ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]" : "border-[var(--line)] hover:border-[var(--line-strong)]")}
          >
            {c.label} <span className="font-[family-name:var(--font-dm-mono)] text-xs opacity-60">{c.items?.length ?? 0}</span>
          </button>
        ))}
        <Button variant="ghost" onClick={() => setCategoryForm("new")}><Plus className="size-4" />Category</Button>
      </div>

      {!active ? (
        <Empty>No categories yet.</Empty>
      ) : (
        <section className={cn(card, "p-4")}>
          <div className="mb-3 flex items-start gap-2">
            <div className="mr-auto min-w-0">
              <h2 className="font-semibold">{active.label}</h2>
              <p className="text-sm text-[var(--muted)]">{active.description}</p>
            </div>
            <Button variant="ghost" icon aria-label="Edit category" onClick={() => setCategoryForm(active)}><Pencil className="size-4" /></Button>
            <Button variant="ghost" icon aria-label="Delete category" onClick={() => setDeletingCategory(active)}><Trash2 className="size-4" /></Button>
          </div>

          <ul className="divide-y divide-[var(--line)]">
            {items.map((item, i) => (
              <li key={`${active.id}-${i}`} className="py-3">
                {editingItem === i ? (
                  <ItemEditor item={item} onCancel={() => setEditingItem(null)} onSave={async (v) => (await saveItems(items.map((x, j) => (j === i ? v : x)))) && setEditingItem(null)} />
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <i aria-hidden className={cn(item.icon, "w-6 text-center text-2xl")} />
                    <div className="min-w-0 flex-1 basis-32">
                      <p className="font-medium">{item.name}</p>
                      {item.note && <p className="truncate text-sm text-[var(--muted)]">{item.note}</p>}
                    </div>
                    <Badge>{item.proficiency}</Badge>
                    <Badge>{item.years}y</Badge>
                    <div className="ml-auto flex">
                      <Button variant="ghost" icon aria-label={`Edit ${item.name}`} disabled={saving} onClick={() => setEditingItem(i)}><Pencil className="size-4" /></Button>
                      <fieldset disabled={saving || editingItem !== null} className="disabled:opacity-40">
                        <RowActions index={i} length={items.length} onMove={(to) => void saveItems(move(items, i, to))} onRemove={() => setDeletingItem(i)} />
                      </fieldset>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {editingItem === "new" ? (
            <ItemEditor onCancel={() => setEditingItem(null)} onSave={async (v) => (await saveItems([...items, v])) && setEditingItem(null)} />
          ) : (
            <Button className="mt-2" disabled={saving} onClick={() => setEditingItem("new")}><Plus className="size-4" />Add item</Button>
          )}
        </section>
      )}

      {categoryForm && (
        <CategoryForm category={categoryForm === "new" ? null : categoryForm} defaultOrder={nextOrder(categories.map((c) => c.order))} onSave={store.save} onClose={() => setCategoryForm(null)} />
      )}
      {deletingCategory && (
        <ConfirmDialog title="Delete category?" message={`"${deletingCategory.label}" and its ${deletingCategory.items?.length ?? 0} items will be permanently removed.`} onConfirm={() => store.remove(deletingCategory.id)} onClose={() => setDeletingCategory(null)} />
      )}
      {deletingItem !== null && items[deletingItem] && (
        <ConfirmDialog title="Delete item?" message={`"${items[deletingItem]!.name}" will be removed from ${active!.label}.`} onConfirm={() => saveItems(items.filter((_, j) => j !== deletingItem))} onClose={() => setDeletingItem(null)} />
      )}
    </div>
  );
}
