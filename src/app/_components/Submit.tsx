"use client";

import { useFormStatus } from "react-dom";

export default function Submit({ children, className = "primary" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button disabled={pending} aria-busy={pending} className={className}>
    {pending ? "Please wait…" : children}
  </button>;
}
