"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const linkClass = (href: string) =>
    pathname === href
      ? "block rounded-2xl bg-purple-600 px-5 py-4 font-semibold text-white shadow-lg shadow-purple-200"
      : "block rounded-2xl px-5 py-4 font-medium text-gray-600 transition hover:bg-purple-50 hover:text-purple-700";

  return (
    <nav className="mt-10 space-y-3">
      <Link href="/dashboard" className={linkClass("/dashboard")}>
        Dashboard
      </Link>

      <Link href="/dashboard/users" className={linkClass("/dashboard/users")}>
        Users
      </Link>

      <Link
        href="/dashboard/sessions"
        className={linkClass("/dashboard/sessions")}
      >
        Sessions
      </Link>

      <Link
        href="/dashboard/settings"
        className={linkClass("/dashboard/settings")}
      >
        Settings
      </Link>
    </nav>
  );
}