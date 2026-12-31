"use client";
import { useState } from "react";
import type { Certificate, CertificateLevel } from "@/lib/admin/types";
import { nextOrder } from "@/lib/admin/utils";
import { ChipInput } from "../ui/ChipInput";
import { Drawer } from "../ui/Drawer";
import { Field, Input, Select } from "../ui/Field";
import { IssuerLogo } from "./IssuerLogo";

const LEVELS: readonly CertificateLevel[] = ["Professional", "Associate", "Specialization", "Course"];

interface Props {
  certificate: Certificate | null;
  all: Certificate[];
  onSave: (payload: object, id?: string) => Promise<boolean>;
  onClose: () => void;
}

export function CertificateForm({ certificate, all, onSave, onClose }: Props) {
  const [initial] = useState<Certificate>(() => ({
    id: "", title: "", issuer: "", issuerLogo: "", date: "", expiry: "", credentialId: "", verifyUrl: "",
    level: "Course", skills: [], featured: false, order: nextOrder(all.map((c) => c.order)),
    ...certificate,
  }));
  const [form, setForm] = useState(initial);
  const [orderText, setOrderText] = useState(String(initial.order));
  const set = <K extends keyof Certificate>(key: K) => (value: Certificate[K]) => setForm((f) => ({ ...f, [key]: value }));
  const dirty = JSON.stringify(form) !== JSON.stringify(initial) || orderText !== String(initial.order);

  const submit = () => {
    const { id: _id, updatedAt: _updatedAt, ...rest } = form;
    return onSave({ ...rest, order: Number(orderText) || 0 }, certificate?.id);
  };

  return (
    <Drawer title={certificate ? "Edit certificate" : "New certificate"} dirty={dirty} onClose={onClose} onSubmit={submit}>
      <Field label="Title"><Input required value={form.title} onChange={set("title")} /></Field>
      <Field label="Issuer"><Input required value={form.issuer} onChange={set("issuer")} /></Field>
      <div className="flex items-end gap-3">
        <IssuerLogo src={form.issuerLogo} name={form.issuer} />
        <Field label="Issuer logo URL" className="flex-1"><Input value={form.issuerLogo ?? ""} onChange={set("issuerLogo")} /></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Issued" hint="Free text, e.g. Mar 2026"><Input required value={form.date} onChange={set("date")} /></Field>
        <Field label="Expires (optional)"><Input value={form.expiry ?? ""} onChange={set("expiry")} /></Field>
        <Field label="Level"><Select value={form.level} options={LEVELS} onChange={set("level")} /></Field>
        <Field label="Sort order"><Input type="number" value={orderText} onChange={setOrderText} /></Field>
      </div>
      <Field label="Credential ID"><Input value={form.credentialId ?? ""} onChange={set("credentialId")} /></Field>
      <Field label="Verify URL"><Input type="url" value={form.verifyUrl ?? ""} onChange={set("verifyUrl")} placeholder="https://" /></Field>
      <ChipInput label="Skills" values={form.skills} onChange={set("skills")} />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={form.featured} onChange={(e) => set("featured")(e.target.checked)} className="size-4 accent-[var(--fg)]" />
        Featured
      </label>
    </Drawer>
  );
}
