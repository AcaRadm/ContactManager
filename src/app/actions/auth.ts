"use server";

import { redirect } from "next/navigation";
import { field, validEmail } from "../_lib/api";
import { database } from "../_lib/session";

export async function loginAction(form: FormData) {
  const email = field(form, "email").toLowerCase();
  const password = form.get("password");
  if (!validEmail(email) || typeof password !== "string" || !password) redirect("/login?error=invalid");
  const db = await database(true);
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) redirect(error.code === "email_not_confirmed" ? "/login?error=confirm" : "/login?error=invalid");
  redirect("/contact");
}

export async function register(form: FormData) {
  const name = field(form, "name");
  const email = field(form, "email").toLowerCase();
  const password = form.get("password");
  if (!name || !validEmail(email) || typeof password !== "string" || password.length < 8) {
    redirect("/register?error=invalid");
  }
  const db = await database(true);
  const { data, error } = await db.auth.signUp({ email, password, options: { data: { name } } });
  if (error) redirect(error.code === "user_already_exists" ? "/register?error=exists" : "/register?error=signup");
  redirect(data.session ? "/contact" : "/login?error=confirm");
}

export async function logout() {
  const db = await database(true);
  const { error } = await db.auth.signOut({ scope: "local" });
  if (error) throw new Error("Sign out failed");
  redirect("/login");
}
