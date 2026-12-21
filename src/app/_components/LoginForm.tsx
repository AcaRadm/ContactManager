import Submit from "./Submit";
import Link from "next/link";
import { loginAction, register } from "../actions/auth";
import { currentUser } from "../_lib/session";
import { redirect } from "next/navigation";

export default async function LoginForm({ signup = false, error }: { signup?: boolean; error?: string }) {
  if (await currentUser()) redirect("/contact");
  const title = signup ? "Register" : "Login";
  return <section className="card mt-10 space-y-6 p-8">
    <h1 className="text-2xl font-bold">{title}</h1>
    {error === "confirm" ? <p role="status">Check your email to confirm your account, then log in.</p> : error === "signup" ? <p role="alert">Registration failed. Try again later.</p> : error && <p className="warning" role="alert">{error === "exists" ? "Email already registered." : signup ? "Enter a name, valid email and at least 8 password characters." : "Incorrect email or password."}</p>}
    <form action={signup ? register : loginAction} className="space-y-4">
      {signup && <label>Name<input name="name" autoComplete="name" required /></label>}
      <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      <label>Password<input type="password" name="password" minLength={signup ? 8 : 1} autoComplete={signup ? "new-password" : "current-password"} required /></label>
      <Submit className="primary w-full text-sm font-medium">{title}</Submit>
    </form>
    <p className="text-center text-sm">{signup ? "Already registered?" : "Need an account?"} <Link className="link" href={signup ? "/login" : "/register"}>{signup ? "Login" : "Register"}</Link></p>
  </section>;
}
