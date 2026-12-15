import { AdminSidebar } from "../AdminSidebar";
import { BooksManager } from "./BooksManager";
import { BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminBooksPage() {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-5xl">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
            <BookOpen className="h-6 w-6" style={{ color: "var(--color-link)" }} />
            Course Books
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
            The flip-books shown on /docs. Add new books, edit titles, publish or hide them, and manage every page.
          </p>
        </div>
        <BooksManager />
      </div>
    </div>
  );
}
