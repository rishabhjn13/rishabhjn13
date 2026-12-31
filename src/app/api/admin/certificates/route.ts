import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snap = await adminDb
    .collection("certificates")
    .orderBy("order", "asc")
    .get();

  const certificates = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  return NextResponse.json({ certificates });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const docId = (body.id || body.slug || "").trim();
  if (!docId || !body.title || !body.issuer) {
    return NextResponse.json(
      { error: "id, title, and issuer are required" },
      { status: 400 }
    );
  }

  await adminDb
    .collection("certificates")
    .doc(docId)
    .set({
      ...body,
      id: docId,
      order: Number(body.order ?? 999),
      skills: Array.isArray(body.skills) ? body.skills : [],
      featured: Boolean(body.featured),
      updatedAt: new Date().toISOString(),
    });

  revalidatePath("/");
  return NextResponse.json({ ok: true, id: docId }, { status: 201 });
}
