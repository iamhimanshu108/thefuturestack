import Link from "next/link";
export default function NotFound() {
  return (
    <main className="band grid min-h-[60vh] place-items-center text-center">
      <div>
        <h1 className="h2">Page not found</h1>
        <p className="lead mx-auto">This page has moved or never existed.</p>
        <Link href="/home" className="btn-primary mt-6">Go to home</Link>
      </div>
    </main>
  );
}
