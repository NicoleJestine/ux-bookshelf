import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper px-6 py-24 text-ink">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">404 · Mis-shelved</p>
        <h1 className="display mt-5 text-6xl">This volume could not be found.</h1>
        <Link className="button-primary mt-10 inline-flex" href="/">Return to the bookshelf</Link>
      </div>
    </main>
  );
}
