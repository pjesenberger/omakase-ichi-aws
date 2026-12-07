import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { sessionUserId } from "@/lib/session";

// Current user: reads the session cookie and the matching profile, redirects to login when missing

export type Profile = {
  id: string;
  kind: "customer" | "staff";
  name: string;
  surname: string;
  phone: string | null;
  role: string | null;
  branch: string | null;
};

export async function currentProfile(): Promise<Profile | null> {
  await connection();
  const id = await sessionUserId();
  if (!id) return null;

  const { rows } = await db.query<Profile>(
    "select id, kind, name, surname, phone, role, branch from profiles where id = $1",
    [id],
  );
  return rows[0] ?? null;
}

export async function requireCustomer() {
  const profile = await currentProfile();
  if (profile?.kind !== "customer") redirect("/login");
  return profile;
}

export async function requireStaff() {
  const profile = await currentProfile();
  if (profile?.kind !== "staff") redirect("/staff/login");
  return profile;
}
