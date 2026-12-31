"use client";
import { useState } from "react";
import { Button } from "./Button";
import { useOverlay } from "./useOverlay";

interface Props {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => unknown | Promise<unknown>;
  onClose: () => void;
}

/** Mount it only while open. */
export function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onClose }: Props) {
  const [busy, setBusy] = useState(false);
  const ref = useOverlay<HTMLDivElement>(() => !busy && onClose());

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/40 p-4" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <div ref={ref} tabIndex={-1} role="alertdialog" aria-modal="true" aria-label={title} className="admin-pop w-full max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-xl outline-none">
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-2 break-words text-sm text-[var(--muted)]">{message}</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={onClose} disabled={busy}>Cancel</Button>
          <Button
            variant="danger"
            loading={busy}
            onClick={async () => {
              setBusy(true);
              await onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
