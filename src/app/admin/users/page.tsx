import { AdminSidebar } from "../AdminSidebar";
import { StudentManager } from "../dashboard/StudentManager";
import { Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminUsersPage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
            <Users className="h-6 w-6" style={{ color: "var(--color-link)" }} />
            Users
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            Create a username and password for each student. They sign in from the &quot;Username &amp; Password&quot; tab.
          </p>
        </div>
        <div className="surface-card p-5 md:p-6">
          <StudentManager />
        </div>
      </div>
    </div>
  );
}
