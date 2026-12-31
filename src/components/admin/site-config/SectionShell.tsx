import type { FormEvent, ReactNode } from "react";
import { Button } from "../ui/Button";
import { LoadError, Skeletons } from "../ui/Display";

interface Props {
  ready: boolean;
  error: string | null;
  reload: () => void;
  submit: (e: FormEvent) => void;
  saving: boolean;
  dirty: boolean;
  children: () => ReactNode;
}

export function SectionShell({ ready, error, reload, submit, saving, dirty, children }: Props) {
  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!ready) return <Skeletons rows={3} />;
  return (
    <form onSubmit={submit} className="space-y-5">
      <fieldset disabled={saving} className="min-w-0 space-y-5">{children()}</fieldset>
      <div className="flex items-center justify-end gap-3">
        {dirty && <span className="text-xs text-[var(--muted)]">Unsaved changes</span>}
        <Button type="submit" variant="primary" loading={saving} disabled={!dirty}>Save</Button>
      </div>
    </form>
  );
}
