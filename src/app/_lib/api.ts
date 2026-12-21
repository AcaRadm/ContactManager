import { notFound } from "next/navigation";
import { requireUser } from "./session";

export type Contact = { id: number; name: string; email: string };

export function contactId(id: string) {
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) notFound();
  return Number(id);
}

export async function ownedContact(id: string) {
  const db = await requireUser();
  const { data, error } = await db.from("contacts").select("id,name,email")
    .eq("id", contactId(id)).maybeSingle<Contact>();
  if (error) throw new Error("Cannot load contact");
  if (!data) notFound();
  return data;
}

export function field(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function validEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
