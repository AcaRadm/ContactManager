"use server";

import { redirect, notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { field, contactId, validEmail } from "../_lib/api";
import { requireUser } from "../_lib/session";

function finish() {
  revalidatePath("/contact");
  redirect("/contact");
}

export async function saveContact(form: FormData) {
  const db = await requireUser();
  const rawId = field(form, "id");
  const id = rawId ? contactId(rawId) : null;
  const name = field(form, "name");
  const email = field(form, "email");
  if (!name || name.length > 120 || !validEmail(email)) {
    redirect((id ? "/contact/edit/" + id : "/contact/new") + "?error=invalid");
  }
  const table = db.from("contacts");
  const mutation = id ? table.update({name,email}).eq("id", id) : table.insert({name,email});
  const { data, error } = await mutation.select("id").maybeSingle();
  if (error) throw new Error("Cannot save contact");
  if (!data) notFound();
  finish();
}

export async function deleteContact(form: FormData) {
  const db = await requireUser();
  const id = contactId(field(form, "id"));
  const { data, error } = await db.from("contacts").delete().eq("id", id).select("id").maybeSingle();
  if (error) throw new Error("Cannot delete contact");
  if (!data) notFound();
  finish();
}
