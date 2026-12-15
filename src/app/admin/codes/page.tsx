import { AdminSidebar } from "../AdminSidebar";
import { CodeGenerator } from "../dashboard/CodeGenerator";
import { KeyRound } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminCodesPage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
            <KeyRound className="h-6 w-6" style={{ color: "var(--color-link)" }} />
            Access Codes
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            One-time codes for quick access. Each code works once and expires.
          </p>
        </div>
        <div className="surface-card p-5 md:p-6">
          <CodeGenerator />
        </div>
      </div>
    </div>
  );
}
