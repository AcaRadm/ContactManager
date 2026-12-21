import ContactForm from "@/app/_components/ContactForm";
import { ownedContact } from "@/app/_lib/api";

export default async function Page({ params, searchParams }: PageProps<"/contact/edit/[id]">) {
  const contact = await ownedContact((await params).id);
  return <ContactForm contact={contact} error={!!(await searchParams).error} />;
}
