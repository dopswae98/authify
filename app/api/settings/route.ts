import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { verifyToken, createToken } from "@/lib/auth";

type CurrentUser = {
  id: number;
  name: string;
  email: string;
};

type DbUser = {
  id: number;
  name: string;
  email: string;
  password: string;
};

export async function PATCH(req: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const currentUser = (await verifyToken(token)) as CurrentUser | null;

  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, email, currentPassword, newPassword } = await req.json();

  const user = db
    .prepare("SELECT * FROM users WHERE id = ?")
    .get(currentUser.id) as DbUser | undefined;

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  if (newPassword) {
    const validPassword = await bcrypt.compare(currentPassword, user.password);

    if (!validPassword) {
      return NextResponse.json(
        { error: "Current password is incorrect" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    db.prepare("UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?")
      .run(name, email, hashedPassword, currentUser.id);
  } else {
    db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?")
      .run(name, email, currentUser.id);
  }

  const newToken = await createToken({
    id: currentUser.id,
    name,
    email,
  });

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", newToken, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}