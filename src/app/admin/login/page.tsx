"use client";

import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("admin@webdocs.dev");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session) router.push("/admin/dashboard");
  }, [session, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/admin/dashboard");
    }
  };

  if (session) return null;

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <div className="w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <BookOpen className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--color-brand-500)" }} />
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>Sign in to manage WebDocs content</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border p-6 space-y-4"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg text-sm font-medium text-white transition-all duration-150 disabled:opacity-50 hover:opacity-90"
            style={{ backgroundColor: "var(--color-brand-500)" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-xs text-center" style={{ color: "var(--color-text-tertiary)" }}>
            Default: admin@webdocs.dev / admin123
          </p>
        </form>
      </div>
    </div>
  );
}
