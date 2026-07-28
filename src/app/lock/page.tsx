"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BookOpen, Lock } from "lucide-react";

export default function LockPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.ok) {
        router.push(redirect);
      } else {
        setError("Incorrect password");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <div className="w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <BookOpen className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--color-brand-500)" }} />
          <h1 className="text-2xl font-bold">WebDocs</h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>This site is password protected</p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border p-6 space-y-4" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}>
          <div className="text-center">
            <Lock className="h-8 w-8 mx-auto mb-2" style={{ color: "var(--color-text-tertiary)" }} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              placeholder="Enter site password"
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading || !password.trim()}
            className="w-full py-2 rounded-lg text-sm font-medium text-white transition-all duration-150 disabled:opacity-50 hover:opacity-90"
            style={{ backgroundColor: "var(--color-brand-500)" }}
          >
            {loading ? "Checking..." : "Unlock"}
          </button>
        </form>
      </div>
    </div>
  );
}
