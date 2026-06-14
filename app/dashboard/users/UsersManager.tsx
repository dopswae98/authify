"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  plan: string;
  created_at: string;
};

export default function UsersManager({ users }: { users: User[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role} ${user.plan}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function deleteUser(id: number) {
    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (!confirmDelete) return;

    await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });

    router.refresh();
  }

  async function saveUser(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!editingUser) return;

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const role = String(formData.get("role") || "User");
    const plan = String(formData.get("plan") || "Free");

    await fetch(`/api/users/${editingUser.id}`, {
      method: "PATCH",
      body: JSON.stringify({ name, email, role, plan }),
    });

    setEditingUser(null);
    router.refresh();
  }

  async function upgradeUser(user: User) {
    await fetch(`/api/users/${user.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        name: user.name,
        email: user.email,
        role: user.role,
        plan: "Pro",
      }),
    });

    router.refresh();
  }

  return (
    <>
      <div className="mt-8 rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="heading-font text-2xl font-bold text-gray-950">
              User Management
            </h2>
            <p className="mt-2 text-gray-500">
              Search, edit, delete, upgrade, and manage users.
            </p>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm outline-none focus:border-purple-400 md:w-80"
          />
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-purple-50 text-sm text-gray-600">
              <tr>
                <th className="px-5 py-4">ID</th>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Plan</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-t border-gray-100 text-sm">
                  <td className="heading-font px-5 py-4">{user.id}</td>
                  <td className="px-5 py-4 font-semibold">{user.name}</td>
                  <td className="px-5 py-4 text-gray-600">{user.email}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={
                        user.plan === "Pro"
                          ? "rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700"
                          : "rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700"
                      }
                    >
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="space-x-2 px-5 py-4">
                    <button
                      onClick={() => setEditingUser(user)}
                      className="rounded-xl bg-sky-100 px-3 py-2 text-xs font-semibold text-sky-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => upgradeUser(user)}
                      className="rounded-xl bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700"
                    >
                      Upgrade
                    </button>

                    <button
                      onClick={() => deleteUser(user.id)}
                      className="rounded-xl bg-red-100 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <form
            onSubmit={saveUser}
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
          >
            <h3 className="heading-font text-2xl font-bold">Edit User</h3>

            <div className="mt-5">
              <label className="text-sm font-medium">Name</label>
              <input
                name="name"
                defaultValue={editingUser.name}
                className="mt-2 w-full rounded-2xl border px-4 py-3 outline-purple-500"
              />
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium">Email</label>
              <input
                name="email"
                defaultValue={editingUser.email}
                className="mt-2 w-full rounded-2xl border px-4 py-3 outline-purple-500"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Role</label>
                <select
                  name="role"
                  defaultValue={editingUser.role}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                >
                  <option>User</option>
                  <option>Admin</option>
                  <option>Manager</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Plan</label>
                <select
                  name="plan"
                  defaultValue={editingUser.plan}
                  className="mt-2 w-full rounded-2xl border px-4 py-3"
                >
                  <option>Free</option>
                  <option>Pro</option>
                  <option>Enterprise</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="rounded-xl border px-5 py-3 font-semibold"
              >
                Cancel
              </button>

              <button className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}