"use client";
import { Award, FolderKanban, Layers, LayoutGrid, PanelLeftClose, PanelLeftOpen, Settings2, X, type LucideIcon } from "lucide-react";
import type { Section } from "@/lib/admin/types";
import { cn } from "@/lib/admin/utils";
import { Button } from "./ui/Button";
import { monoLabel } from "./ui/Field";
import { useOverlay } from "./ui/useOverlay";

export const NAV: { id: Section; label: string; Icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", Icon: LayoutGrid },
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "certificates", label: "Certificates", Icon: Award },
  { id: "tech", label: "Tech Stack", Icon: Layers },
  { id: "site", label: "Site Config", Icon: Settings2 },
];

interface Props {
  section: Section;
  onSelect: (s: Section) => void;
  collapsed: boolean;
  onCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function Links({ section, onSelect, collapsed }: Pick<Props, "section" | "onSelect" | "collapsed">) {
  return (
    <nav className="space-y-1">
      {NAV.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          title={collapsed ? label : undefined}
          aria-label={label}
          aria-current={section === id ? "page" : undefined}
          onClick={() => onSelect(id)}
          className={cn(
            "flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm transition",
            section === id ? "bg-[var(--hover)] font-medium" : "text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)]",
            collapsed && "justify-center px-0",
          )}
        >
          <Icon className="size-4 shrink-0" />
          {!collapsed && label}
        </button>
      ))}
    </nav>
  );
}

function MobileDrawer(props: Props) {
  const ref = useOverlay<HTMLElement>(props.onCloseMobile);
  return (
    <div className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={(e) => e.target === e.currentTarget && props.onCloseMobile()}>
      <aside ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Menu" className="admin-pop h-full w-64 border-r border-[var(--line)] bg-[var(--bg)] p-3 outline-none">
        <div className="mb-3 flex justify-end">
          <Button variant="ghost" icon aria-label="Close menu" onClick={props.onCloseMobile}><X className="size-4" /></Button>
        </div>
        <Links section={props.section} onSelect={props.onSelect} collapsed={false} />
      </aside>
    </div>
  );
}

export function Sidebar(props: Props) {
  const { collapsed, onCollapse, mobileOpen } = props;
  return (
    <>
      <aside className={cn("sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-[var(--line)] p-3 transition-[width] md:flex", collapsed ? "w-16" : "w-56")}>
        <div className={cn("mb-4 flex h-9 items-center", collapsed ? "justify-center" : "justify-between pl-3")}>
          {!collapsed && <span className={monoLabel}>Portfolio CMS</span>}
          <Button variant="ghost" icon aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onCollapse}>
            {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
          </Button>
        </div>
        <Links section={props.section} onSelect={props.onSelect} collapsed={collapsed} />
      </aside>
      {mobileOpen && <MobileDrawer {...props} />}
    </>
  );
}
