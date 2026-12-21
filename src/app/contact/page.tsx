import type { Contact } from "../_lib/api";
import { requireUser } from "../_lib/session";
import ContactList from "../_components/ContactList";

export default async function ContactPage() {
  const db = await requireUser();
  const { data, error } = await db.from("contacts").select("id,name,email").order("name").returns<Contact[]>();
  if (error) throw new Error("Cannot load contacts");
  return <ContactList contacts={data} />;
}
