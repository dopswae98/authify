import { NextResponse } from "next/server";
import db from "@/lib/db";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(req: Request, { params }: Params) {
  const { id } = await params;
  const { name, email, role, plan } = await req.json();

  db.prepare(
    `
    UPDATE users
    SET name = ?, email = ?, role = ?, plan = ?
    WHERE id = ?
    `
  ).run(name, email, role, plan, id);

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request, { params }: Params) {
  const { id } = await params;

  db.prepare("DELETE FROM users WHERE id = ?").run(id);

  return NextResponse.json({ success: true });
}