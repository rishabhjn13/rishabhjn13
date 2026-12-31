"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { api, errorMessage } from "@/lib/admin/api";
import type { SiteConfig } from "@/lib/admin/types";
import { useToast } from "../ui/Toast";

/** Load and save one site-config section. `normalize` fills in missing fields. */
export function useSection<K extends keyof SiteConfig>(section: K, label: string, normalize: (raw: any) => SiteConfig[K]) {
  const toast = useToast();
  const [value, setValue] = useState<SiteConfig[K] | null>(null);
  const [saved, setSaved] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const normalizeRef = useRef(normalize);
  const url = `/api/admin/site-config/${section}`;

  const reload = useCallback(async () => {
    setError(null);
    try {
      const json = await api<any>(url);
      const next = normalizeRef.current(json?.data ?? json?.[section] ?? json ?? {});
      setValue(next);
      setSaved(JSON.stringify(next));
    } catch (e) {
      setError(errorMessage(e));
    }
  }, [url, section]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!value) return;
    setSaving(true);
    try {
      await api(url, "PUT", value);
      setSaved(JSON.stringify(value));
      toast.success(`${label} saved`);
    } catch (err) {
      toast.error(errorMessage(err));
    }
    setSaving(false);
  };

  return { value, setValue, error, reload, submit, saving, dirty: !!value && JSON.stringify(value) !== saved };
}
