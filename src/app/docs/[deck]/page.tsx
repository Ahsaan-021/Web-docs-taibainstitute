import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookReader } from "@/components/BookReader";
import { getPublishedBook } from "@/lib/books";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ deck: string }> }): Promise<Metadata> {
  const { deck } = await params;
  const book = await getPublishedBook(deck);
  if (!book) return { title: "Not found — WebDocs" };
  return {
    title: `${book.title} Course Book — WebDocs`,
    description: `${book.title} course notes, read page by page. ${book.count} pages.`,
  };
}

export default async function DeckPage({ params }: { params: Promise<{ deck: string }> }) {
  const { deck } = await params;
  const book = await getPublishedBook(deck);
  if (!book || book.pages.length === 0) notFound();

  return (
    <BookReader slug={book.slug} title={book.title} subtitle={book.subtitle} accent={book.accent} pages={book.pages} />
  );
}
