"use client";
import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { api, errorMessage } from "@/lib/admin/api";
import type { Certificate, Project, Section, StatusCard, TechCategory } from "@/lib/admin/types";
import type { Collection } from "@/lib/admin/useCollection";
import { cn } from "@/lib/admin/utils";
import { Button } from "./ui/Button";
import { card, LoadError, Skeletons } from "./ui/Display";
import { monoLabel } from "./ui/Field";
import { StatusCardPreview } from "./site-config/StatusCardPreview";

interface Props {
  projects: Collection<Project>;
  certificates: Collection<Certificate>;
  tech: Collection<TechCategory>;
  onNavigate: (section: Section, create?: boolean) => void;
}

export function Overview({ projects, certificates, tech, onNavigate }: Props) {
  const [status, setStatus] = useState<StatusCard | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const json = await api<any>("/api/admin/site-config/status_card");
      setStatus(json?.data ?? json?.status_card ?? json ?? {});
    } catch (e) {
      setError(errorMessage(e));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const stats = [
    { label: "Live projects", section: "projects" as const, store: projects, value: projects.data.filter((p) => p.status === "Live").length },
    { label: "Certificates", section: "certificates" as const, store: certificates, value: certificates.data.length },
    { label: "Tech items", section: "tech" as const, store: tech, value: tech.data.reduce((n, c) => n + (c.items?.length ?? 0), 0) },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <button key={s.label} type="button" onClick={() => onNavigate(s.section)} className={cn(card, "p-5 text-left transition hover:-translate-y-0.5 hover:border-[var(--line-strong)]")}>
            <span className={monoLabel}>{s.label}</span>
            <span className="mt-2 block text-3xl font-semibold tabular-nums">{s.store.loading || s.store.error ? "—" : s.value}</span>
            {s.store.error && <span className="text-xs text-red-600">{s.store.error}</span>}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => onNavigate("projects", true)}><Plus className="size-4" />New project</Button>
        <Button onClick={() => onNavigate("certificates", true)}><Plus className="size-4" />New certificate</Button>
        <Button onClick={() => onNavigate("tech", true)}><Plus className="size-4" />New tech category</Button>
      </div>
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className={monoLabel}>Status card</h2>
          <Button variant="ghost" onClick={() => onNavigate("site")}>Edit</Button>
        </div>
        {error ? <LoadError message={error} onRetry={load} /> : status ? <StatusCardPreview value={status} /> : <Skeletons rows={1} />}
      </section>
    </div>
  );
}
