"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Shield } from "lucide-react";

function AccessForm() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/verify-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      if (res.ok) {
        const redirect = searchParams.get("redirect") || "/";
        router.push(redirect);
      } else {
        const data = await res.json();
        setError(data.error || "Invalid code");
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
          <Shield className="h-12 w-12 mx-auto mb-3" style={{ color: "var(--color-brand-500)" }} />
          <h1 className="text-2xl font-bold">Access Required</h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            Enter your access code to view the course
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border p-6 space-y-4"
          style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)" }}
        >
          <div>
            <label className="block text-sm font-medium mb-1">Access Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. A1B2C3D4"
              required
              className="w-full px-3 py-2.5 rounded-lg border text-sm tracking-widest font-mono text-center text-lg"
              style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-primary)" }}
              autoFocus
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg text-sm font-medium text-white transition-all duration-150 disabled:opacity-50 hover:opacity-90"
            style={{ backgroundColor: "var(--color-brand-500)" }}
          >
            {loading ? "Verifying..." : "Access Course"}
          </button>
        </form>

        <p className="text-center text-xs mt-6" style={{ color: "var(--color-text-tertiary)" }}>
          Having trouble?{" "}
          <a
            href="https://wa.me/923098298812"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:underline"
            style={{ color: "var(--color-brand-500)" }}
          >
            Contact on WhatsApp
          </a>
        </p>
      </div>
    </div>
  );
}

export default function AccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>Loading...</div>
      </div>
    }>
      <AccessForm />
    </Suspense>
  );
}
