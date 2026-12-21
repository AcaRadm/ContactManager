import Link from "next/link";
import LogoutButton from "./LogoutButton";
import { currentUser } from "../_lib/session";

export default async function Navbar() {
  const user = await currentUser();
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-xl font-bold text-blue-600">Contact Manager</Link>
        <div className="flex items-center gap-4 sm:gap-8">
          {user ? (
            <>
              <Link href="/contact" className="hover:text-blue-600">Contacts</Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-blue-600">Login</Link>
              <Link href="/register" className="hover:text-blue-600">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
