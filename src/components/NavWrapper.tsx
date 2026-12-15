"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function NavWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  // Reading view: navbar stays, but the book owns the whole viewport (no footer).
  const isReader = pathname.startsWith("/docs/");

  if (isAdmin) return <>{children}</>;

  if (isReader) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </>
  );
}
