"use client";

import { usePathname } from "next/navigation";
import { NavWrapper } from "./NavWrapper";
import { CourseAgentWidget } from "./CourseAgentWidget";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMinimal = pathname === "/access" || pathname === "/admin/login";

  if (isMinimal) return <>{children}</>;

  return (
    <>
      <NavWrapper>{children}</NavWrapper>
      <CourseAgentWidget />
    </>
  );
}
