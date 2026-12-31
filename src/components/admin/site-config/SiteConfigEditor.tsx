"use client";
import { useState } from "react";
import { cn } from "@/lib/admin/utils";
import { StatusCardForm } from "./StatusCardForm";
import { ContactForm } from "./ContactForm";
import { FooterForm } from "./FooterForm";

const TABS = [
  { id: "status_card", label: "Status Card", Form: StatusCardForm },
  { id: "contact", label: "Contact", Form: ContactForm },
  { id: "footer", label: "Footer", Form: FooterForm },
] as const;

export function SiteConfigEditor() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("status_card");
  return (
    <div className="space-y-4">
      <div role="tablist" className="flex gap-1 border-b border-[var(--line)]">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cn("-mb-px border-b-2 px-3 py-2 text-sm", tab === t.id ? "border-[var(--fg)] font-medium" : "border-transparent text-[var(--muted)]")}>
            {t.label}
          </button>
        ))}
      </div>
      {/* All three stay mounted so switching tabs keeps unsaved edits. */}
      {TABS.map(({ id, Form }) => (
        <div key={id} role="tabpanel" hidden={tab !== id}><Form /></div>
      ))}
    </div>
  );
}
