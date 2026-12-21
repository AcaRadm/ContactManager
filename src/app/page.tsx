import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-items-center pt-20 text-center">
      <h1 className="text-4xl font-bold">Welcome to Contact Manager</h1>
      <p className="mt-2 text-lg text-gray-600">Manage your contacts easily and efficiently</p>
      <Image loading="eager" src="/contacts.svg" alt="Contact manager" width={300} height={150}
        className="mt-5 rounded-lg shadow-lg" />
      <Link href="/contact" className="mt-7 text-lg text-gray-700 hover:underline">
        Start managing your contacts today!
      </Link>
    </div>
  );
}
