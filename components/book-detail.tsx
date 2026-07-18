"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getBookBySlug, type Book } from "@/data/books";
import { Header } from "./header";
import { BookCover } from "./book-cover";
import { ArrowIcon } from "./icons";

const sectionLinks = [
  ["principles", "Core principles"], ["practice", "Best practice"], ["frameworks", "Frameworks"],
  ["process", "Process"], ["example", "In practice"], ["mistakes", "Common mistakes"], ["resources", "Toolkit"],
];

export function BookDetail({ book, previous, next }: { book: Book; previous: Book; next: Book }) {
  return (
    <main className="detail-page" style={{ "--detail-accent": book.colors[0], "--detail-dark": book.colors[2] } as React.CSSProperties}>
      <Header inverse />
      <section className="detail-hero">
        <motion.div className="detail-cover" initial={{ opacity: 0, rotateY: -24, x: -50 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}><BookCover book={book} /></motion.div>
        <motion.div className="detail-intro" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .65 }}>
          <p className="eyebrow">Volume {book.number} · {book.category}</p>
          <h1 className="display">{book.title}</h1>
          <p className="detail-deck">{book.overview}</p>
          <div className="detail-meta"><span>Reading time<br/><strong>{book.readTime} minutes</strong></span><span>Level<br/><strong>{book.level}</strong></span></div>
          <a href="#principles" className="button-light">Start reading <ArrowIcon className="h-4 w-4"/></a>
        </motion.div>
      </section>

      <div className="article-shell">
        <aside className="toc"><p>In this volume</p>{sectionLinks.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</aside>
        <article className="article-content">
          <section className="lead-copy"><p className="eyebrow">01 · Orientation</p><p>{book.introduction}</p></section>

          <ContentSection id="principles" number="02" title="Core principles" intro="The ideas that should remain true even when the context, interface or technology changes.">
            <div className="principle-grid">{book.principles.map((item, index) => <div key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></div>)}</div>
          </ContentSection>

          <ContentSection id="practice" number="03" title="Best practice" intro="Use these as decision prompts, not as a checklist to apply without context.">
            <ul className="check-list">{book.bestPractices.map((item) => <li key={item}>{item}</li>)}</ul>
          </ContentSection>

          <ContentSection id="frameworks" number="04" title="Frameworks & methods" intro="Choose the lightest method that gives the team enough evidence to make the next decision.">
            <div className="method-list">{book.frameworks.map((item) => <div key={item.name}><h3>{item.name}</h3><p>{item.description}</p></div>)}</div>
          </ContentSection>

          <ContentSection id="process" number="05" title="A practical process" intro="A repeatable path from ambiguity to an evidence-informed outcome.">
            <ol className="process-list">{book.process.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>)}</ol>
          </ContentSection>

          <ContentSection id="example" number="06" title="In practice" intro="A concrete product scenario shows how the discipline changes the decision.">
            <div className="case-study"><p className="eyebrow">Real-world scenario</p><h3>{book.example.title}</h3><p>{book.example.body}</p><div><strong>Why it works</strong><span>{book.example.outcome}</span></div></div>
          </ContentSection>

          <ContentSection id="mistakes" number="07" title="Common mistakes" intro="These patterns usually indicate that the method has become theatre rather than a decision tool.">
            <div className="mistake-list">{book.mistakes.map((item) => <div key={item}><span>×</span><p>{item}</p></div>)}</div>
          </ContentSection>

          <ContentSection id="resources" number="08" title="Build your toolkit" intro="Practical starting points for applying and extending this discipline.">
            <div className="resource-columns">
              <ResourceGroup title="Tools" items={book.tools} />
              <ResourceGroup title="Books & articles" items={book.resources} />
              <ResourceGroup title="Watch & learn" items={book.videos} />
              <ResourceGroup title="Templates" items={book.templates} downloadable />
            </div>
          </ContentSection>
        </article>
      </div>

      <section className="related-section"><p className="eyebrow">Continue exploring</p><h2 className="display">Related volumes</h2><div>{book.related.map((slug) => {
        const relatedBook = getBookBySlug(slug) || next;
        return <Link key={slug} href={`/book/${relatedBook.slug}`}><span>{relatedBook.number}</span><strong>{relatedBook.title}</strong><ArrowIcon className="h-5 w-5"/></Link>;
      })}</div></section>

      <nav className="book-pagination" aria-label="Book navigation">
        <Link href={`/book/${previous.slug}`}><small>Previous volume</small><span>← {previous.title}</span></Link>
        <Link href="/" className="all-books">All books</Link>
        <Link href={`/book/${next.slug}`}><small>Next volume</small><span>{next.title} →</span></Link>
      </nav>
    </main>
  );
}

function ContentSection({ id, number, title, intro, children }: { id: string; number: string; title: string; intro: string; children: React.ReactNode }) {
  return <section id={id} className="content-section"><div className="section-heading"><p className="eyebrow">{number} · Field notes</p><h2>{title}</h2><p>{intro}</p></div>{children}</section>;
}

function ResourceGroup({ title, items, downloadable = false }: { title: string; items: string[]; downloadable?: boolean }) {
  return <div><h3>{title}</h3>{items.map((item) => downloadable ? <button key={item} onClick={() => window.print()}>{item}<span>↓</span></button> : <p key={item}>{item}<span>↗</span></p>)}</div>;
}
