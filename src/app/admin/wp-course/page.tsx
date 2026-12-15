import { AdminSidebar } from "../AdminSidebar";
import { WpModulesManager } from "./WpModulesManager";
import { GraduationCap } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminWpCoursePage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
            <GraduationCap className="h-6 w-6" style={{ color: "var(--color-link)" }} />
            WordPress Outline
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            The WordPress course outline (/wordpress-course). It stays hidden from students until you switch it on. Edit titles, topics and tools, reorder, hide or add modules.
          </p>
        </div>
        <WpModulesManager />
      </div>
    </div>
  );
}
