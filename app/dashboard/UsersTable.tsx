"use client";

import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export default function UsersTable({ users }: { users: User[] }) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) => {
    const text = `${user.name} ${user.email} ${user.id}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-100">
      <div className="flex flex-col gap-5 border-b border-gray-100 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="heading-font text-2xl font-bold text-gray-950">
            Registered Users
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Search and view users from your SQLite database.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm outline-none transition focus:border-purple-400 focus:bg-white md:w-72"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-purple-50 text-sm text-gray-600">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Joined</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                  No matching users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-t border-gray-100 text-sm transition hover:bg-purple-50/50"
                >
                  <td className="heading-font px-6 py-5 text-gray-600">
                    {user.id}
                  </td>

                  <td className="px-6 py-5 font-semibold text-gray-900">
                    {user.name}
                  </td>

                  <td className="px-6 py-5 text-gray-600">{user.email}</td>

                  <td className="px-6 py-5">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-xs font-semibold text-green-700">
                      Active
                    </span>
                  </td>

                  <td className="px-6 py-5 text-gray-600">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}