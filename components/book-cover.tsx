import type { CSSProperties } from "react";
import type { Book } from "@/data/books";

export function BookCover({ book, compact = false }: { book: Book; compact?: boolean }) {
  const style = { "--cover-a": book.colors[0], "--cover-b": book.colors[1], "--cover-ink": book.colors[2] } as CSSProperties;
  return (
    <div className={`book-cover art-${book.art} ${compact ? "book-cover--compact" : ""}`} style={style} aria-label={`${book.title} book cover`}>
      <div className="book-spine" />
      <div className="book-art" aria-hidden="true"><i/><i/><i/></div>
      <div className="book-edition">The UX Library · {book.number}</div>
      <div className="book-title">{book.title}</div>
      <div className="book-category">{book.category}</div>
    </div>
  );
}
