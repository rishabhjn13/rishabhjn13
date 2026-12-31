"use client";
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/admin/ui/Toast";
import { api, errorMessage, unwrapList } from "./api";

export interface Collection<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  save: (payload: object, id?: string) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
}

/** Fetch + CRUD for one REST collection. `noun` is used in toast messages. */
export function useCollection<T>(base: string, noun: string, getId: (item: T) => string): Collection<T> {
  const toast = useToast();
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setData(unwrapList<T>(await api(base)));
      setError(null);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [base]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const save = async (payload: object, id?: string) => {
    try {
      await api(id ? `${base}/${encodeURIComponent(id)}` : base, id ? "PATCH" : "POST", payload);
      toast.success(`${noun} ${id ? "updated" : "created"}`);
      await reload();
      return true;
    } catch (e) {
      toast.error(errorMessage(e));
      return false;
    }
  };

  const remove = async (id: string) => {
    const previous = data;
    setData((list) => list.filter((item) => getId(item) !== id)); // optimistic
    try {
      await api(`${base}/${encodeURIComponent(id)}`, "DELETE");
      toast.success(`${noun} deleted`);
      await reload();
      return true;
    } catch (e) {
      setData(previous);
      toast.error(errorMessage(e));
      return false;
    }
  };

  return { data, loading, error, reload, save, remove };
}
