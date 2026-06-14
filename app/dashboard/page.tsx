import db from "@/lib/db";
import LogoutButton from "./LogoutButton";
import UsersTable from "./UsersTable";

type User = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export default async function DashboardPage() {
  const users = db
    .prepare("SELECT id, name, email, created_at FROM users ORDER BY id DESC")
    .all() as User[];

  return (
    <>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
            Secure user management
          </p>

          <h2 className="heading-font text-4xl font-bold tracking-tight text-gray-950">
            Dashboard
          </h2>

          <p className="mt-3 max-w-xl text-gray-600">
            View all users who created accounts and manage authentication
            records.
          </p>
        </div>

        <LogoutButton />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100">
          <p className="text-sm font-medium text-gray-500">Total Users</p>

          <h3 className="heading-font mt-3 text-5xl font-bold text-purple-700">
            {users.length}
          </h3>

          <p className="mt-3 text-sm text-green-600">All registered users</p>
        </div>

        <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-xl shadow-green-100">
          <p className="text-sm font-medium text-gray-500">Active Users</p>

          <h3 className="heading-font mt-3 text-5xl font-bold text-green-600">
            {users.length}
          </h3>

          <p className="mt-3 text-sm text-green-600">Currently available</p>
        </div>

        <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xl shadow-sky-100">
          <p className="text-sm font-medium text-gray-500">Current Session</p>

          <h3 className="heading-font mt-3 text-5xl font-bold text-sky-600">
            1
          </h3>

          <p className="mt-3 text-sm text-gray-500">You are logged in</p>
        </div>
      </div>

      <UsersTable users={users} />
    </>
  );
}