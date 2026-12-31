"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "./Button";
import { ConfirmDialog } from "./ConfirmDialog";
import { useOverlay } from "./useOverlay";

interface Props {
  title: string;
  dirty: boolean;
  onClose: () => void;
  /** Resolve `true` to close the drawer. */
  onSubmit: () => Promise<boolean>;
  children: ReactNode;
}

/** Slide-over form. Mount it only while open. */
export function Drawer({ title, dirty, onClose, onSubmit, children }: Props) {
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const requestClose = () => {
    if (saving) return;
    if (dirty) setConfirming(true);
    else onClose();
  };
  const ref = useOverlay<HTMLFormElement>(requestClose);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onSubmit();
    setSaving(false);
    if (ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onMouseDown={(e) => e.target === e.currentTarget && requestClose()}>
      <form ref={ref} tabIndex={-1} onSubmit={submit} role="dialog" aria-modal="true" aria-label={title} className="admin-slide flex h-full w-full max-w-xl flex-col border-l border-[var(--line)] bg-[var(--bg)] shadow-2xl outline-none">
        <header className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3">
          <h2 className="truncate font-semibold">{title}</h2>
          <Button variant="ghost" icon aria-label="Close" onClick={requestClose}><X className="size-4" /></Button>
        </header>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">{children}</div>
        <footer className="flex justify-end gap-2 border-t border-[var(--line)] px-5 py-3">
          <Button onClick={requestClose} disabled={saving}>Cancel</Button>
          <Button type="submit" variant="primary" loading={saving}>Save</Button>
        </footer>
      </form>
      {confirming && (
        <ConfirmDialog title="Discard changes?" message="Your unsaved edits will be lost." confirmLabel="Discard" onConfirm={onClose} onClose={() => setConfirming(false)} />
      )}
    </div>
  );
}
