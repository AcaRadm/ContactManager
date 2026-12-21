"use client";

import Link from "next/link";
import { useState } from "react";
import type { Contact } from "../_lib/api";
import { deleteContact } from "../actions/contacts";
import Submit from "./Submit";

export default function ContactList({ contacts }: { contacts: Contact[] }) {
  const [query, setQuery] = useState("");
  const [reverse, setReverse] = useState(false);
  const term = query.trim().toLowerCase();
  const visible = contacts.filter(({ name, email }) =>
    [name, email].some(value => value.toLowerCase().includes(term))
  ).sort((a,b) => a.name.localeCompare(b.name, "en") * (reverse ? -1 : 1));

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1>Your Contacts</h1>
        <Link className="primary" href="/contact/new">Add Contact</Link>
      </div>
      <ul className="space-y-4">
        {visible.map(contact => (
          <li key={contact.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
            <div className="min-w-0 break-all">
              <h2 className="text-lg font-semibold">{contact.name}</h2>
              <a className="hover:underline" href={"mailto:" + contact.email}>{contact.email}</a>
            </div>
            <div className="flex items-center gap-3">
              <Link className="action text-blue-600" href={"/contact/edit/" + contact.id}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M11 4H3v17h17v-8M8 16l1-5L19 1l4 4-10 10zM16 4l4 4"/>
                </svg>
                Edit
              </Link>
              <form className="flex" action={deleteContact} onSubmit={event => {
                if (!window.confirm("Delete " + contact.name + "?")) event.preventDefault();
              }}>
                <input type="hidden" name="id" value={contact.id} />
                <Submit className="action text-red-800">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M2 6h20M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
                  </svg>
                  Delete
                </Submit>
              </form>
            </div>
          </li>
        ))}
      </ul>
      {!visible.length && <p role="status">{contacts.length ? "No matching contacts." : "No contacts yet."}</p>}
      {contacts.length > 0 && (
        <details className="mt-5 text-sm text-gray-600">
          <summary className="cursor-pointer">Search and sort</summary>
          <div className="flex max-w-md items-center gap-4">
            <input type="search" aria-label="Search contacts" placeholder="Search by name or email" value={query} onChange={e => setQuery(e.target.value)} />
            <button className="shrink-0" onClick={() => setReverse(!reverse)} aria-label="Reverse name order">{reverse ? "Z → A" : "A → Z"}</button>
          </div>
        </details>
      )}
    </section>
  );
}
