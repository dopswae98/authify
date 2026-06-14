"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = String(formData.get("name") || "");
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");

  const res = await fetch("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    setError(data.error);
    return;
  }

  router.push("/dashboard");
}

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-purple-50 to-blue-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold text-gray-900">Create account</h1>
        <p className="mt-2 text-gray-500">
          Already have an account?{" "}
          <Link href="/signin" className="text-purple-600">
            Sign in
          </Link>
        </p>

        {error && <p className="mt-4 text-red-500">{error}</p>}

        <div className="mt-6">
          <label className="text-sm font-medium">Full name</label>
          <input
            name="name"
            type="text"
            className="mt-2 w-full rounded-xl border px-4 py-3 outline-purple-500"
            placeholder="Enter your name"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-medium">Email address</label>
          <input
            name="email"
            type="email"
            className="mt-2 w-full rounded-xl border px-4 py-3 outline-purple-500"
            placeholder="Enter your email"
          />
        </div>

        <div className="mt-4">
          <label className="text-sm font-medium">Password</label>
          <input
            name="password"
            type="password"
            className="mt-2 w-full rounded-xl border px-4 py-3 outline-purple-500"
            placeholder="Create password"
          />
        </div>

        <button className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white">
          Create account
        </button>
      </form>
    </main>
  );
}