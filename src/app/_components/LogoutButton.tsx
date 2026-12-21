import Submit from "./Submit";
import { logout } from "../actions/auth";

export default function LogoutButton() {
  return <form action={logout}><Submit className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600">Logout</Submit></form>;
}
