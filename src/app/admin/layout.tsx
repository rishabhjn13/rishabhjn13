import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Mono, DM_Sans } from "next/font/google";
import { ToastProvider } from "@/components/admin/ui/Toast";
import { ThemeRoot } from "@/components/admin/ThemeRoot";
import "./admin.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono" });

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeRoot className={`${sans.variable} ${mono.variable}`}>
      {/* Devicon classes for the tech stack previews */}
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      <ToastProvider>{children}</ToastProvider>
    </ThemeRoot>
  );
}
