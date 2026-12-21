import LoginForm from "@/app/_components/LoginForm";

export default async function Page({ searchParams }: PageProps<"/login">) {
  const { error } = await searchParams;
  return <LoginForm signup={false} error={typeof error === "string" ? error : undefined} />;
}
