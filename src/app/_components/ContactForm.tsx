import Submit from "./Submit";
import Link from "next/link";
import type { Contact } from "../_lib/api";
import { saveContact } from "../actions/contacts";

export default function ContactForm({ contact, error }: { contact?: Contact; error: boolean }) {
  return <form action={saveContact} className="card space-y-3">
    <h1 className="mb-6 text-2xl">{contact ? "Edit Contact" : "Add Contact"}</h1>
    {error && <p role="alert" className="warning">Enter a name and valid email.</p>}
    {contact && <input name="id" type="hidden" value={contact.id} />}
    <label>Name<input name="name" maxLength={120} defaultValue={contact?.name} required /></label>
    <label>Email<input name="email" maxLength={254} type="email" defaultValue={contact?.email} required /></label>
    <div className="flex items-center gap-5">
      <Submit className="primary bg-blue-500 text-sm">Save Contact</Submit>
      <Link className="link text-sm" href="/contact">Cancel</Link>
    </div>
  </form>;
}
