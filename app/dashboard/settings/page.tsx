import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import SettingsForm from "./SettingsForm";

type CurrentUser = {
  id: number;
  name: string;
  email: string;
};

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/signin");

  const currentUser = (await verifyToken(token)) as CurrentUser | null;

  if (!currentUser) redirect("/signin");

  return (
    <>
      <h1 className="heading-font text-4xl font-bold text-gray-950">
        Settings
      </h1>

      <p className="mt-3 text-gray-600">
        Manage your profile, account email, and password.
      </p>

      <SettingsForm user={currentUser} />
    </>
  );
}