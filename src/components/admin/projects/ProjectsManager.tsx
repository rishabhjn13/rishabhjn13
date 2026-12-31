"use client";
import { useEffect, useState } from "react";
import { CodeXml, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import type { Project } from "@/lib/admin/types";
import type { Collection } from "@/lib/admin/useCollection";
import { cn, safeHref } from "@/lib/admin/utils";
import { Button } from "../ui/Button";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { Badge, card, Empty, LoadError, Skeletons } from "../ui/Display";
import { ProjectForm } from "./ProjectForm";

export const projectId = (p: Project) => p.id ?? p.slug;

export interface ManagerProps {
  createNow: boolean;
  onCreateHandled: () => void;
}

const tone = { Live: "green", "In Progress": "amber", Archived: "neutral" } as const;
const iconLink = "inline-grid size-8 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]";

export function ProjectsManager({ store, query, createNow, onCreateHandled }: ManagerProps & { store: Collection<Project>; query: string }) {
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);

  useEffect(() => {
    if (createNow && !store.loading) {
      setEditing("new");
      onCreateHandled();
    }
  }, [createNow, store.loading, onCreateHandled]);

  const q = query.trim().toLowerCase();
  const rows = store.data
    .filter((p) => [p.title, p.slug, p.tagline, p.status, ...(p.tags ?? []), ...(p.stack ?? [])].join(" ").toLowerCase().includes(q))
    .sort((a, b) => (a.indexOrder ?? 0) - (b.indexOrder ?? 0));

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button variant="primary" disabled={store.loading} onClick={() => setEditing("new")}><Plus className="size-4" />New project</Button>
      </div>
      {store.loading ? (
        <Skeletons />
      ) : store.error ? (
        <LoadError message={store.error} onRetry={store.reload} />
      ) : !rows.length ? (
        <Empty>{q ? "No projects match your search." : "No projects yet."}</Empty>
      ) : (
        <ul className="space-y-3">
          {rows.map((p) => (
            <li key={projectId(p)} className={cn(card, "flex flex-wrap items-center gap-3 p-4 transition hover:border-[var(--line-strong)]")}>
              <span className="w-8 font-[family-name:var(--font-dm-mono)] text-xs text-[var(--muted)]" title="indexOrder">{p.indexOrder}</span>
              <span className="size-2.5 rounded-full" style={{ background: p.accentHex }} />
              <div className="min-w-0 flex-1 basis-40">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-medium">{p.title}</h3>
                  <Badge tone={tone[p.status] ?? "neutral"}>{p.status}</Badge>
                </div>
                <p className="truncate text-sm text-[var(--muted)]">{p.tagline}</p>
              </div>
              <div className="ml-auto flex">
                {safeHref(p.liveUrl) && <a className={iconLink} href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`Live site of ${p.title}`}><ExternalLink className="size-4" /></a>}
                {safeHref(p.githubUrl) && <a className={iconLink} href={p.githubUrl} target="_blank" rel="noreferrer" aria-label={`GitHub repo of ${p.title}`}><CodeXml className="size-4" /></a>}
                <Button variant="ghost" icon aria-label={`Edit ${p.title}`} onClick={() => setEditing(p)}><Pencil className="size-4" /></Button>
                <Button variant="ghost" icon aria-label={`Delete ${p.title}`} onClick={() => setDeleting(p)}><Trash2 className="size-4" /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {editing && <ProjectForm project={editing === "new" ? null : editing} all={store.data} onSave={store.save} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmDialog title="Delete project?" message={`"${deleting.title}" will be permanently removed.`} onConfirm={() => store.remove(projectId(deleting))} onClose={() => setDeleting(null)} />}
    </div>
  );
}
