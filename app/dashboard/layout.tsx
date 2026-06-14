import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import Sidebar from "./Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/signin");

  const currentUser = await verifyToken(token);

  if (!currentUser) redirect("/signin");

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-sky-50">
      <aside className="fixed left-0 top-0 hidden h-full w-72 border-r border-purple-100 bg-white/80 p-6 shadow-xl backdrop-blur-xl md:block">
        <h1 className="heading-font text-2xl font-bold text-purple-700">
          Authify
        </h1>

        <Sidebar />

        <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-purple-100 bg-white p-5 shadow-lg">
          <p className="text-sm text-gray-500">Signed in as</p>
          <p className="heading-font mt-2 truncate text-sm font-bold text-gray-900">
            {String(currentUser.name)}
          </p>
          <p className="mt-1 truncate text-xs text-gray-500">
            {String(currentUser.email)}
          </p>
        </div>
      </aside>

      <section className="p-6 md:ml-72 md:p-10">{children}</section>
    </main>
  );
}