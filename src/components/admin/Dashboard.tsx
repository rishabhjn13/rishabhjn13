"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut, Menu, Moon, Search, Sun } from "lucide-react";
import { api, errorMessage } from "@/lib/admin/api";
import type { Certificate, Project, Section, TechCategory } from "@/lib/admin/types";
import { useCollection } from "@/lib/admin/useCollection";
import { Sidebar, NAV } from "./Sidebar";
import { useTheme } from "./ThemeRoot";
import { Overview } from "./Overview";
import { ProjectsManager, projectId } from "./projects/ProjectsManager";
import { CertificatesManager } from "./certificates/CertificatesManager";
import { TechStackManager } from "./tech-stack/TechStackManager";
import { SiteConfigEditor } from "./site-config/SiteConfigEditor";
import { Button } from "./ui/Button";
import { control } from "./ui/Field";
import { useToast } from "./ui/Toast";

export function Dashboard({ siteUrl }: { siteUrl: string }) {
  const router = useRouter();
  const toast = useToast();
  const { dark, toggle } = useTheme();
  const [section, setSection] = useState<Section>("overview");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [creating, setCreating] = useState<Section | null>(null);
  const [siteVisited, setSiteVisited] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const projects = useCollection<Project>("/api/admin/projects", "Project", projectId);
  const certificates = useCollection<Certificate>("/api/admin/certificates", "Certificate", (c) => c.id);
  const tech = useCollection<TechCategory>("/api/admin/tech-stack", "Tech stack", (c) => c.id);

  const go = (next: Section, create = false) => {
    setSection(next);
    setQuery("");
    setMobileOpen(false);
    setCreating(create ? next : null);
    if (next === "site") setSiteVisited(true);
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await api("/api/admin/logout", "POST");
      router.replace("/admin/login");
      router.refresh();
    } catch (e) {
      toast.error(errorMessage(e));
      setLoggingOut(false);
    }
  };

  const searchable = section === "projects" || section === "certificates";
  const consumed = () => setCreating(null);

  return (
    <div className="flex min-h-dvh">
      <Sidebar section={section} onSelect={go} collapsed={collapsed} onCollapse={() => setCollapsed(!collapsed)} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 border-b border-[var(--line)] bg-[var(--bg)] px-4 py-3 sm:px-6">
          <Button variant="ghost" icon aria-label="Open menu" className="md:!hidden" onClick={() => setMobileOpen(true)}><Menu className="size-4" /></Button>
          <h1 className="mr-auto text-base font-semibold tracking-tight">{NAV.find((n) => n.id === section)!.label}</h1>
          {searchable && (
            <div className="relative order-last w-full sm:order-none sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-[var(--muted)]" />
              <input type="search" aria-label={`Search ${section}`} placeholder={`Search ${section}…`} value={query} onChange={(e) => setQuery(e.target.value)} className={`${control} h-9 !pl-9`} />
            </div>
          )}
          <Button variant="ghost" icon aria-label="Toggle theme" onClick={toggle}>{dark ? <Sun className="size-4" /> : <Moon className="size-4" />}</Button>
          <a href={siteUrl} target="_blank" rel="noreferrer" aria-label="View live site" className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm text-[var(--muted)] hover:text-[var(--fg)]">
            <span className="hidden lg:inline">View Live Site</span><ExternalLink className="size-4" />
          </a>
          <Button aria-label="Log out" loading={loggingOut} onClick={logout}>
            {!loggingOut && <LogOut className="size-4" />}<span className="hidden sm:inline">Logout</span>
          </Button>
        </header>

        <main className="mx-auto max-w-5xl p-4 sm:p-6">
          {section === "overview" && <Overview projects={projects} certificates={certificates} tech={tech} onNavigate={go} />}
          {section === "projects" && <ProjectsManager store={projects} query={query} createNow={creating === "projects"} onCreateHandled={consumed} />}
          {section === "certificates" && <CertificatesManager store={certificates} query={query} createNow={creating === "certificates"} onCreateHandled={consumed} />}
          {section === "tech" && <TechStackManager store={tech} createNow={creating === "tech"} onCreateHandled={consumed} />}
          {/* Stays mounted after the first visit so unsaved edits survive tab switches. */}
          {siteVisited && <div hidden={section !== "site"}><SiteConfigEditor /></div>}
        </main>
      </div>
    </div>
  );
}
