"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SigninPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    const res = await fetch("/api/auth/signin", {
        method: "POST",
        body: JSON.stringify({ email, password }),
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
        <h1 className="text-3xl font-bold text-gray-900">Sign in</h1>
        <p className="mt-2 text-gray-500">
          Do not have an account?{" "}
          <Link href="/signup" className="text-purple-600">
            Sign up
          </Link>
        </p>

        {error && <p className="mt-4 text-red-500">{error}</p>}

        <div className="mt-6">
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
            placeholder="Enter your password"
          />
        </div>

        <button className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white">
          Sign in
        </button>
      </form>
    </main>
  );
}