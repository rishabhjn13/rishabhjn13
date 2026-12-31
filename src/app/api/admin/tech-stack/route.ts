import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const snap = await adminDb
    .collection("tech_categories")
    .orderBy("order", "asc")
    .get();

  const categories = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const categoryId = (body.id || body.slug || "").trim();
  if (!categoryId || !body.label) {
    return NextResponse.json(
      { error: "id and label are required" },
      { status: 400 }
    );
  }

  await adminDb
    .collection("tech_categories")
    .doc(categoryId)
    .set({
      id: categoryId,
      label: body.label,
      description: body.description ?? "",
      order: Number(body.order ?? 999),
      items: Array.isArray(body.items) ? body.items : [],
      updatedAt: new Date().toISOString(),
    });

  revalidatePath("/");
  return NextResponse.json({ ok: true, id: categoryId }, { status: 201 });
}
