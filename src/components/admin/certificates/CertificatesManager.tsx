"use client";
import { useEffect, useState } from "react";
import { ExternalLink, Pencil, Plus, Star, Trash2 } from "lucide-react";
import type { Certificate } from "@/lib/admin/types";
import type { Collection } from "@/lib/admin/useCollection";
import { cn, safeHref } from "@/lib/admin/utils";
import type { ManagerProps } from "../projects/ProjectsManager";
import { Button } from "../ui/Button";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { Badge, card, Empty, LoadError, Skeletons } from "../ui/Display";
import { CertificateForm } from "./CertificateForm";
import { IssuerLogo } from "./IssuerLogo";

export function CertificatesManager({ store, query, createNow, onCreateHandled }: ManagerProps & { store: Collection<Certificate>; query: string }) {
  const [editing, setEditing] = useState<Certificate | "new" | null>(null);
  const [deleting, setDeleting] = useState<Certificate | null>(null);

  useEffect(() => {
    if (createNow && !store.loading) {
      setEditing("new");
      onCreateHandled();
    }
  }, [createNow, store.loading, onCreateHandled]);

  const q = query.trim().toLowerCase();
  const rows = store.data
    .filter((c) => [c.title, c.issuer, c.level, c.credentialId, ...(c.skills ?? [])].join(" ").toLowerCase().includes(q))
    .sort((a, b) => Number(b.featured) - Number(a.featured) || (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button variant="primary" disabled={store.loading} onClick={() => setEditing("new")}><Plus className="size-4" />New certificate</Button>
      </div>
      {store.loading ? (
        <Skeletons />
      ) : store.error ? (
        <LoadError message={store.error} onRetry={store.reload} />
      ) : !rows.length ? (
        <Empty>{q ? "No certificates match your search." : "No certificates yet."}</Empty>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {rows.map((c) => (
            <li key={c.id} className={cn(card, "flex flex-col gap-3 p-4", c.featured && "!border-amber-500/50")}>
              <div className="flex gap-3">
                <IssuerLogo src={c.issuerLogo} name={c.issuer} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium leading-snug">{c.title}</h3>
                  <p className="truncate text-sm text-[var(--muted)]">{c.issuer}</p>
                </div>
                {c.featured && <Star aria-label="Featured" className="size-4 shrink-0 fill-amber-400 text-amber-500" />}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge>{c.level}</Badge>
                <Badge>{c.date}{c.expiry ? ` – ${c.expiry}` : ""}</Badge>
                <Badge>#{c.order}</Badge>
              </div>
              <div className="mt-auto flex justify-end">
                {safeHref(c.verifyUrl) && (
                  <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="mr-auto inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--fg)]">
                    Verify<ExternalLink className="size-3.5" />
                  </a>
                )}
                <Button variant="ghost" icon aria-label={`Edit ${c.title}`} onClick={() => setEditing(c)}><Pencil className="size-4" /></Button>
                <Button variant="ghost" icon aria-label={`Delete ${c.title}`} onClick={() => setDeleting(c)}><Trash2 className="size-4" /></Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {editing && <CertificateForm certificate={editing === "new" ? null : editing} all={store.data} onSave={store.save} onClose={() => setEditing(null)} />}
      {deleting && <ConfirmDialog title="Delete certificate?" message={`"${deleting.title}" will be permanently removed.`} onConfirm={() => store.remove(deleting.id)} onClose={() => setDeleting(null)} />}
    </div>
  );
}
