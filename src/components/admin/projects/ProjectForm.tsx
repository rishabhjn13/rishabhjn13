"use client";
import { useState } from "react";
import type { Project, ProjectStatus } from "@/lib/admin/types";
import { isHex, nextOrder, slugify } from "@/lib/admin/utils";
import { ChipInput } from "../ui/ChipInput";
import { Drawer } from "../ui/Drawer";
import { control, Field, Input, Select, Textarea } from "../ui/Field";
import { ListEditor } from "../ui/ListEditor";
import { useToast } from "../ui/Toast";
import { projectId } from "./ProjectsManager";

const STATUSES: readonly ProjectStatus[] = ["Live", "In Progress", "Archived"];

interface Props {
  project: Project | null;
  all: Project[];
  onSave: (payload: object, id?: string) => Promise<boolean>;
  onClose: () => void;
}

const blank = (order: number): Project => ({
  slug: "", title: "", tagline: "", description: "", year: String(new Date().getFullYear()), role: "",
  status: "In Progress", tags: [], stack: [], liveUrl: "", githubUrl: "", highlights: [], accent: "",
  accentHex: "#0f0f0f", index: String(order).padStart(2, "0"), indexOrder: order, images: [],
});

export function ProjectForm({ project, all, onSave, onClose }: Props) {
  const toast = useToast();
  const [initial] = useState<Project>(() => {
    const base = blank(nextOrder(all.map((p) => p.indexOrder)));
    return project ? { ...base, ...project } : base;
  });
  const [form, setForm] = useState(initial);
  const [orderText, setOrderText] = useState(String(initial.indexOrder));
  const set = <K extends keyof Project>(key: K) => (value: Project[K]) => setForm((f) => ({ ...f, [key]: value }));
  const dirty = JSON.stringify(form) !== JSON.stringify(initial) || orderText !== String(initial.indexOrder);

  const submit = async () => {
    const slug = slugify(form.slug || form.title);
    if (!slug) return toast.error("Add a slug using letters or numbers"), false;
    if (!isHex(form.accentHex)) return toast.error("Accent must be a 6-digit hex, like #0f0f0f"), false;
    if (all.some((p) => p.slug === slug && (!project || projectId(p) !== projectId(project)))) {
      return toast.error("Another project already uses that slug"), false;
    }
    const { id: _id, updatedAt: _updatedAt, ...rest } = form;
    // Keep `year` / `index` as numbers if that is how they are stored.
    const keepType = (value: string | number, original: unknown) =>
      typeof original === "number" && Number.isFinite(Number(value)) ? Number(value) : String(value);
    const payload = {
      ...rest,
      slug,
      year: keepType(form.year, project?.year),
      index: keepType(form.index, project?.index),
      indexOrder: Number(orderText) || 0,
      highlights: form.highlights.map((s) => s.trim()).filter(Boolean),
      images: form.images.map((s) => s.trim()).filter(Boolean),
    };
    return onSave(payload, project ? projectId(project) : undefined);
  };

  return (
    <Drawer title={project ? `Edit ${project.title}` : "New project"} dirty={dirty} onClose={onClose} onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title"><Input required value={form.title} onChange={set("title")} /></Field>
        <Field label="Slug" hint={project ? "Changing it may break links." : "Blank = generated from title."}>
          <Input value={form.slug} onChange={set("slug")} placeholder={slugify(form.title)} />
        </Field>
      </div>
      <Field label="Tagline"><Input value={form.tagline} onChange={set("tagline")} /></Field>
      <Field label="Description"><Textarea rows={5} value={form.description} onChange={set("description")} /></Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Year"><Input value={form.year} onChange={set("year")} /></Field>
        <Field label="Role"><Input value={form.role} onChange={set("role")} /></Field>
        <Field label="Status"><Select value={form.status} options={STATUSES} onChange={set("status")} /></Field>
        <Field label="Index label"><Input value={form.index} onChange={set("index")} /></Field>
        <Field label="Sort order"><Input type="number" value={orderText} onChange={setOrderText} /></Field>
        <Field label="Accent name"><Input value={form.accent} onChange={set("accent")} /></Field>
      </div>
      <Field label="Accent color">
        <div className="flex gap-2">
          <input type="color" aria-label="Pick accent color" value={isHex(form.accentHex) ? form.accentHex : "#000000"} onChange={(e) => set("accentHex")(e.target.value)} className={`${control} h-9 !w-14 cursor-pointer !px-1`} />
          <Input aria-label="Accent hex" value={form.accentHex} onChange={set("accentHex")} className="font-[family-name:var(--font-dm-mono)]" />
        </div>
      </Field>
      <ChipInput label="Tags" values={form.tags} onChange={set("tags")} />
      <ChipInput label="Stack" values={form.stack} onChange={set("stack")} />
      <Field label="Live URL"><Input type="url" value={form.liveUrl ?? ""} onChange={set("liveUrl")} placeholder="https://" /></Field>
      <Field label="GitHub URL"><Input type="url" value={form.githubUrl ?? ""} onChange={set("githubUrl")} placeholder="https://github.com/…" /></Field>
      <ListEditor label="Highlights" values={form.highlights} onChange={set("highlights")} />
      <ListEditor label="Images" preview values={form.images} onChange={set("images")} placeholder="Image URL or /path" />
    </Drawer>
  );
}
