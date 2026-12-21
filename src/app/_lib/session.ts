import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

export async function database(write = false) {
  const jar = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll(values) {
        // The proxy refreshes cookies during page loads.
        if (write) values.forEach(({name, value, options}) => jar.set(name, value, options));
      },
    },
  });
}

export const currentUser = cache(async () => {
  const db = await database();
  const { data } = await db.auth.getUser();
  return data.user?.id;
});

export async function requireUser() {
  if (!(await currentUser())) redirect("/login");
  return database();
}
