"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <section className="card space-y-4">
    <h1>Something went wrong</h1>
    <p>Check that the contact server is running and try again.</p>
    <button className="primary" onClick={retry}>Try again</button>
  </section>;
}
