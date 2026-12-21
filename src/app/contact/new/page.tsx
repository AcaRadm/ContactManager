import ContactForm from "@/app/_components/ContactForm";
import { requireUser } from "@/app/_lib/session";

export default async function Page({ searchParams }: PageProps<"/contact/new">) {
  await requireUser();
  return <ContactForm error={!!(await searchParams).error} />;
}
