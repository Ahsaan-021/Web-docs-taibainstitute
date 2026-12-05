import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookReader } from "@/components/BookReader";
import decks from "@/data/decks.json";

type DeckPage = { n: number; src: string; text: string };
type Deck = { pages: DeckPage[]; count: number };

const DECKS = decks as unknown as Record<string, Deck>;

const META: Record<string, { title: string; subtitle: string; accent: string }> = {
  html: {
    title: "HTML",
    subtitle: "Website Designing Course · Class Notes",
    accent: "#f5a623",
  },
  css: {
    title: "CSS",
    subtitle: "Website Designing Course · Class Notes",
    accent: "#7d9dff",
  },
};

export function generateStaticParams() {
  return Object.keys(META).map((deck) => ({ deck }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ deck: string }>;
}): Promise<Metadata> {
  const { deck } = await params;
  const meta = META[deck];
  if (!meta) return { title: "Not found — WebDocs" };
  return {
    title: `${meta.title} Course Book — WebDocs`,
    description: `${meta.title} course notes, read page by page. ${DECKS[deck]?.count ?? 0} pages.`,
  };
}

export default async function DeckPage({ params }: { params: Promise<{ deck: string }> }) {
  const { deck } = await params;
  const meta = META[deck];
  const data = DECKS[deck];
  if (!meta || !data) notFound();

  return (
    <BookReader
      slug={deck}
      title={meta.title}
      subtitle={meta.subtitle}
      accent={meta.accent}
      pages={data.pages}
    />
  );
}
