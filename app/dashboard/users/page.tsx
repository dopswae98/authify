import db from "@/lib/db";
import UsersManager from "./UsersManager";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  plan: string;
  created_at: string;
};

export default async function UsersPage() {
  const users = db
    .prepare("SELECT id, name, email, role, plan, created_at FROM users ORDER BY id DESC")
    .all() as User[];

  return (
    <>
      <h1 className="heading-font text-4xl font-bold text-gray-950">Users</h1>
      <p className="mt-3 text-gray-600">
        Manage all registered users, roles, and subscription plans.
      </p>

      <UsersManager users={users} />
    </>
  );
}