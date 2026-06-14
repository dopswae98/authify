"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type CurrentUser = {
  id: number;
  name: string;
  email: string;
};

export default function SettingsForm({ user }: { user: CurrentUser }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function saveSettings(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setMessage("");
    setError("");

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const currentPassword = String(formData.get("currentPassword") || "");
    const newPassword = String(formData.get("newPassword") || "");

    const res = await fetch("/api/settings", {
      method: "PATCH",
      body: JSON.stringify({
        name,
        email,
        currentPassword,
        newPassword,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      return;
    }

    setMessage("Settings updated successfully.");
    router.refresh();
  }

  return (
    <form
      onSubmit={saveSettings}
      className="mt-8 max-w-3xl rounded-3xl border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100"
    >
      <h2 className="heading-font text-2xl font-bold text-gray-950">
        Account Settings
      </h2>

      <p className="mt-2 text-gray-500">
        Update your profile details and change your password.
      </p>

      {message && (
        <p className="mt-5 rounded-2xl bg-green-100 px-4 py-3 text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="mt-5 rounded-2xl bg-red-100 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6">
        <label className="text-sm font-medium">Full Name</label>
        <input
          name="name"
          defaultValue={user.name}
          className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-3 outline-purple-500"
        />
      </div>

      <div className="mt-5">
        <label className="text-sm font-medium">Email Address</label>
        <input
          name="email"
          type="email"
          defaultValue={user.email}
          className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-3 outline-purple-500"
        />
      </div>

      <div className="mt-8 rounded-3xl bg-purple-50 p-5">
        <h3 className="heading-font text-xl font-bold text-gray-950">
          Change Password
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Leave password fields empty if you do not want to change it.
        </p>

        <div className="mt-5">
          <label className="text-sm font-medium">Current Password</label>
          <input
            name="currentPassword"
            type="password"
            className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-3 outline-purple-500"
          />
        </div>

        <div className="mt-5">
          <label className="text-sm font-medium">New Password</label>
          <input
            name="newPassword"
            type="password"
            className="mt-2 w-full rounded-2xl border border-gray-200 px-5 py-3 outline-purple-500"
          />
        </div>
      </div>

      <button className="mt-6 rounded-2xl bg-purple-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-100 hover:bg-purple-700">
        Save Settings
      </button>
    </form>
  );
}