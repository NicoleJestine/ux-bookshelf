import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookDetail } from "@/components/book-detail";
import { books, getBookBySlug } from "@/data/books";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};
  return { title: book.title, description: book.overview };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();
  const index = books.findIndex((item) => item.slug === slug);
  const previous = books[(index - 1 + books.length) % books.length];
  const next = books[(index + 1) % books.length];
  return <BookDetail book={book} previous={previous} next={next} />;
}
