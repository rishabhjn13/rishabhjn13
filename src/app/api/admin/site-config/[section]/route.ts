import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

const ALLOWED_CONFIG_DOCS = new Set(["contact", "footer", "status_card"]);

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ section: string }> }
) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { section } = await params;
    if (!ALLOWED_CONFIG_DOCS.has(section)) {
        return NextResponse.json({ error: "Unknown section" }, { status: 404 });
    }

    const doc = await adminDb.collection("site_config").doc(section).get();
    if (!doc.exists) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ id: doc.id, ...doc.data() });
}

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ section: string }> }
) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { section } = await params;
    if (!ALLOWED_CONFIG_DOCS.has(section)) {
        return NextResponse.json({ error: "Unknown section" }, { status: 404 });
    }

    const body = await req.json();
    const { id: _ignored, section: _ignoredSection, ...updates } = body;

    await adminDb
        .collection("site_config")
        .doc(section)
        .set(
            {
                ...updates,
                updatedAt: new Date().toISOString(),
            },
            { merge: true }
        );

    revalidatePath("/");
    return NextResponse.json({ ok: true, id: section });
}

export async function DELETE(
    _req: Request,
    { params }: { params: Promise<{ section: string }> }
) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { section } = await params;
    if (!ALLOWED_CONFIG_DOCS.has(section)) {
        return NextResponse.json({ error: "Unknown section" }, { status: 404 });
    }

    await adminDb.collection("site_config").doc(section).delete();
    revalidatePath("/");
    return NextResponse.json({ ok: true, id: section });
}
