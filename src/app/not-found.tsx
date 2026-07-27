import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-lg mb-8" style={{ color: "var(--color-text-secondary)" }}>
        Page not found
      </p>
      <Link
        href="/"
        className="inline-flex px-4 py-2 rounded-lg text-sm font-medium text-white"
        style={{ backgroundColor: "var(--color-brand-500)" }}
      >
        Go Home
      </Link>
    </div>
  );
}
