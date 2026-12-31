import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { adminDb } from "@/lib/firebase-admin";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { id: _ignored, ...updates } = body;

  await adminDb
    .collection("tech_categories")
    .doc(id)
    .set(
      {
        ...updates,
        ...(updates.order !== undefined ? { order: Number(updates.order) } : {}),
        ...(Array.isArray(updates.items) ? { items: updates.items } : {}),
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );

  revalidatePath("/");
  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await adminDb.collection("tech_categories").doc(id).delete();

  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
