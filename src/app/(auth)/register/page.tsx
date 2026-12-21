import LoginForm from "@/app/_components/LoginForm";

export default async function Page({ searchParams }: PageProps<"/register">) {
  const { error } = await searchParams;
  return <LoginForm signup={true} error={typeof error === "string" ? error : undefined} />;
}
