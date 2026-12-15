import { AdminSidebar } from "../../AdminSidebar";
import { BookPagesManager } from "./BookPagesManager";

export const dynamic = "force-dynamic";

export default async function AdminBookPagesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--color-surface-secondary)" }}>
      <AdminSidebar />
      <div className="flex-1 min-w-0 p-5 md:p-8 max-w-6xl">
        <BookPagesManager bookId={id} />
      </div>
    </div>
  );
}
