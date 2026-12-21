import { Suspense } from "react";
import "./globals.css";
import Navbar from "./_components/Navbar";

export const metadata = { title: "Contact Manager", description: "Manage your personal contacts" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en">
    <body className="min-h-screen bg-gray-50">
      <Suspense fallback={<div className="h-16 bg-white" />}><Navbar /></Suspense>
      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
      </main>
    </body>
  </html>;
}
