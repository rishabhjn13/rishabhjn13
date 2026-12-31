import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

const ALLOWED_CONFIG_DOCS = new Set(["contact", "footer", "status_card"]);

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snap = await adminDb.collection("site_config").get();
  const configs = Object.fromEntries(
    snap.docs.map((doc) => [doc.id, { id: doc.id, ...doc.data() }])
  );

  return NextResponse.json({ configs });
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const docId = String(body.section || body.id || "").trim();
  const data = body.data;

  if (!ALLOWED_CONFIG_DOCS.has(docId)) {
    return NextResponse.json(
      { error: "Invalid config section. Use contact, footer, or status_card." },
      { status: 400 }
    );
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return NextResponse.json(
      { error: "data object is required" },
      { status: 400 }
    );
  }

  await adminDb
    .collection("site_config")
    .doc(docId)
    .set(
      {
        ...data,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );

  revalidatePath("/");
  return NextResponse.json({ ok: true, id: docId });
}
