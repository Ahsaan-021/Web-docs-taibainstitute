"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

function AuthGate({ children }: { children: React.ReactNode }) {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    fetch("/api/admin/check-session")
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setAuthed(true);
        else if (!isLoginPage) router.push("/admin/login");
      })
      .catch(() => {
        if (!isLoginPage) router.push("/admin/login");
      })
      .finally(() => setChecked(true));
  }, [isLoginPage, router]);

  if (isLoginPage) return <>{children}</>;

  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
        <div className="text-sm" style={{ color: "var(--color-text-tertiary)" }}>Loading...</div>
      </div>
    );
  }

  if (!authed) return null;

  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate>{children}</AuthGate>;
}
