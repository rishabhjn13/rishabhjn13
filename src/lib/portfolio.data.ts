import "server-only";
import { adminDb } from "@/lib/firebase-admin";

export type ProjectStatus = "Live" | "In Progress" | "Archived";

export interface Project {
    id: string;
    slug: string;
    index: string;
    indexOrder?: number;
    title: string;
    tagline: string;
    description?: string;
    images?: string[];
    highlights?: string[];
    liveUrl?: string;
    githubUrl?: string;
    status: ProjectStatus;
    accentHex: string;
    tags: string[];
    stack: string[];
    year: string | number;
    role: string;
    updatedAt?: string;
}

export interface FooterLink {
    label: string;
    href: string;
}

export interface FooterColumn {
    heading: string;
    links: FooterLink[];
}

export interface FooterMeta {
    tagline: string;
    statusLabel: string;
    copyright: string;
    madeWith: string;
}

export type Proficiency = "Expert" | "Advanced" | "Intermediate" | "Learning";

export interface TechItem {
    name: string;
    icon: string;
    years: number;
    proficiency: Proficiency;
    note?: string;
}

export interface TechCategory {
    id: string;
    label: string;
    description: string;
    order?: number;
    items: TechItem[];
}

export interface ContactMethod {
    id: string;
    label: string;
    value: string;
    href?: string;
    cta?: string;
    icon: "mail" | "github" | "linkedin" | "twitter" | "location";
}

export interface ContactMeta {
    headline: string;
    subline: string;
    availabilityLabel: string;
    availabilityNote: string;
    responseTime: string;
}

export interface SiteConfig {
    githubUrl: string;
    linkedinUrl: string;
    email: string;
    footerColumns: FooterColumn[];
    footerMeta: FooterMeta;
    contactMethods: ContactMethod[];
    contactMeta: ContactMeta;
}

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date?: string;
    credentialUrl?: string;
    order?: number;
}

function mapProjectDoc(id: string, data: FirebaseFirestore.DocumentData): Project {
    return {
        id,
        slug: String(data.slug ?? id),
        index: String(data.index ?? ""),
        indexOrder: typeof data.indexOrder === "number" ? data.indexOrder : 0,
        title: String(data.title ?? ""),
        tagline: String(data.tagline ?? ""),
        description: typeof data.description === "string" ? data.description : undefined,
        images: Array.isArray(data.images) ? data.images : [],
        highlights: Array.isArray(data.highlights) ? data.highlights : [],
        liveUrl: typeof data.liveUrl === "string" ? data.liveUrl : undefined,
        githubUrl: typeof data.githubUrl === "string" ? data.githubUrl : undefined,
        status: (data.status as ProjectStatus) ?? "Live",
        accentHex: String(data.accentHex ?? "#111111"),
        tags: Array.isArray(data.tags) ? data.tags : [],
        stack: Array.isArray(data.stack) ? data.stack : [],
        year: data.year ?? "",
        role: String(data.role ?? ""),
        updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
    };
}

export async function getProjects(): Promise<Project[]> {
    const snap = await adminDb
        .collection("projects")
        .orderBy("indexOrder", "asc")
        .get();

    return snap.docs.map((doc) => mapProjectDoc(doc.id, doc.data()));
}

export async function getCertificates(): Promise<Certificate[]> {
    const snap = await adminDb.collection("certificates").get();

    return snap.docs
        .map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                title: String(data.title ?? ""),
                issuer: String(data.issuer ?? ""),
                date: typeof data.date === "string" ? data.date : undefined,
                credentialUrl:
                    typeof data.credentialUrl === "string" ? data.credentialUrl : undefined,
                order: typeof data.order === "number" ? data.order : 999,
            };
        })
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export async function getTechCategories(): Promise<TechCategory[]> {
    const snap = await adminDb.collection("techCategories").get();

    return snap.docs
        .map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                label: String(data.label ?? doc.id),
                description: String(data.description ?? ""),
                order: typeof data.order === "number" ? data.order : 999,
                items: Array.isArray(data.items) ? data.items : [],
            };
        })
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export async function getSiteConfig(): Promise<SiteConfig> {
    const snap = await adminDb.collection("siteConfig").doc("main").get();
    const data = snap.exists ? (snap.data() ?? {}) : {};

    return {
        githubUrl: String(data.githubUrl ?? process.env.NEXT_PUBLIC_GITHUB_LINK ?? "#"),
        linkedinUrl: String(data.linkedinUrl ?? process.env.NEXT_PUBLIC_LINKEDIN_LINK ?? "#"),
        email: String(data.email ?? process.env.NEXT_PUBLIC_EMAIL_ADDRESS ?? ""),
        footerColumns: Array.isArray(data.footerColumns) ? data.footerColumns : [],
        footerMeta: (data.footerMeta as FooterMeta) ?? {
            tagline: "",
            statusLabel: "Available",
            copyright: "",
            madeWith: "Next.js",
        },
        contactMethods: Array.isArray(data.contactMethods) ? data.contactMethods : [],
        contactMeta: (data.contactMeta as ContactMeta) ?? {
            headline: "Let's build something",
            subline: "",
            availabilityLabel: "Open to work",
            availabilityNote: "",
            responseTime: "",
        },
    };
}


export async function getProjectBySlug(slug: string): Promise<Project | null> {
    const snap = await adminDb
        .collection("projects")
        .where("slug", "==", slug)
        .limit(1)
        .get();

    if (!snap.empty) {
        const doc = snap.docs[0];
        return mapProjectDoc(doc.id, doc.data());
    }

    const byId = await adminDb.collection("projects").doc(slug).get();
    if (!byId.exists) return null;
    return mapProjectDoc(byId.id, byId.data() ?? {});
}
