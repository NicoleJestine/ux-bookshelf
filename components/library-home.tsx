"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Book } from "@/data/books";
import { Header } from "./header";
import { BookCover } from "./book-cover";
import { ArrowIcon, CloseIcon, SearchIcon } from "./icons";

const groups = [6, 6, 5];

export function LibraryHome({ books }: { books: Book[] }) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [opening, setOpening] = useState<Book | null>(null);

  const categories = ["All", ...Array.from(new Set(books.map((book) => book.category)))];
  const filtered = useMemo(() => books.filter((book) => {
    const matchesQuery = `${book.title} ${book.category} ${book.overview}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "All" || book.category === category);
  }), [books, category, query]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "/" && !(event.target instanceof HTMLInputElement)) { event.preventDefault(); setSearchOpen(true); }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  function openBook(book: Book) {
    if (reduceMotion) { router.push(`/book/${book.slug}`); return; }
    setOpening(book);
    window.setTimeout(() => router.push(`/book/${book.slug}`), 540);
  }

  const shelves: Book[][] = [];
  let cursor = 0;
  groups.forEach((size) => { shelves.push(filtered.slice(cursor, cursor + size)); cursor += size; });
  if (cursor < filtered.length) shelves.push(filtered.slice(cursor));

  return (
    <main className="library-home">
      <Header onSearch={() => setSearchOpen(true)} />
      <section className="library-intro">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <p className="eyebrow">An evolving collection for UX practitioners</p>
          <h1 className="display">Design knowledge,<br/><em>bound to explore.</em></h1>
        </motion.div>
        <motion.div className="intro-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
          <p>Seventeen essential volumes. From foundational principles to emerging practice, each book turns a complex discipline into a practical field guide.</p>
          <a href="#library">Explore the collection <ArrowIcon className="h-4 w-4" /></a>
        </motion.div>
      </section>

      <section id="library" className="bookshelf-wrap" aria-labelledby="collection-title">
        <div className="collection-head">
          <div><p className="eyebrow">The collection</p><h2 id="collection-title">Choose a volume</h2></div>
          <span>{filtered.length.toString().padStart(2, "0")} books</span>
        </div>
        <div className="filter-row" aria-label="Filter books by category">
          {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
        <div className="bookshelf">
          {filtered.length ? shelves.filter(Boolean).map((shelf, shelfIndex) => shelf.length > 0 && (
            <div className="shelf" key={`${category}-${shelfIndex}`}>
              <div className="shelf-books">
                {shelf.map((book, index) => (
                  <motion.button
                    key={book.slug}
                    className="book-button"
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: index * .055, duration: .45 }}
                    onClick={() => openBook(book)}
                    aria-label={`Open ${book.title}`}
                  >
                    <BookCover book={book} />
                    <span className="book-hover-label"><span>{book.number}</span>{book.title}</span>
                  </motion.button>
                ))}
              </div>
              <div className="shelf-board"><span>UXL · {String(shelfIndex + 1).padStart(2, "0")}</span></div>
            </div>
          )) : <div className="empty-state"><p className="eyebrow">No matching volumes</p><h3>Try a broader search.</h3><button onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button></div>}
        </div>
      </section>

      <footer className="home-footer"><p>The UX Library</p><p>Built for learning, questioning and better decisions.</p><p>Edition 2026</p></footer>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search the library" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close search"><CloseIcon className="h-6 w-6" /></button>
            <motion.div className="search-panel" initial={{ y: 30 }} animate={{ y: 0 }}>
              <p className="eyebrow">Search all volumes</p>
              <label className="search-field"><SearchIcon className="h-7 w-7"/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What do you want to learn?" /></label>
              <div className="search-results">
                {filtered.slice(0, 8).map((book) => <button key={book.slug} onClick={() => openBook(book)}><span>{book.number}</span><strong>{book.title}</strong><small>{book.category}</small><ArrowIcon className="h-5 w-5"/></button>)}
                {!filtered.length && <p>No books found. Try a different term.</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {opening && <motion.div className="opening-book" initial={{ opacity: 0, scale: .38, rotateY: -28 }} animate={{ opacity: 1, scale: 1.8, rotateY: 0 }} transition={{ duration: .52, ease: [.22, 1, .36, 1] }}><BookCover book={opening} /></motion.div>}
      </AnimatePresence>
    </main>
  );
}
