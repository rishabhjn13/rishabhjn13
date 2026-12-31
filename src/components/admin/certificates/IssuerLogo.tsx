"use client";
import { useState } from "react";
import { initials } from "@/lib/admin/utils";

export function IssuerLogo({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--line)] bg-white font-[family-name:var(--font-dm-mono)] text-xs text-neutral-700">
      {src && failed !== src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-contain p-1" onError={() => setFailed(src)} />
      ) : (
        initials(name)
      )}
    </div>
  );
}
