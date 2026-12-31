import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const snap = await adminDb
        .collection("projects")
        .orderBy("indexOrder", "asc")
        .get();

    const projects = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json({ projects });
}

export async function POST(req: Request) {
    if (!(await isAdminAuthenticated())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    if (!body.slug || !body.title) {
        return NextResponse.json(
            { error: "slug and title are required" },
            { status: 400 }
        );
    }

    await adminDb
        .collection("projects")
        .doc(body.slug)
        .set({
            ...body,
            updatedAt: new Date().toISOString(),
        });

    revalidatePath("/");
    return NextResponse.json({ ok: true, id: body.slug }, { status: 201 });
}
