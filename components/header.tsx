"use client";

import Link from "next/link";
import { SearchIcon } from "./icons";

export function Header({ onSearch, inverse = false }: { onSearch?: () => void; inverse?: boolean }) {
  return (
    <header className={`site-header ${inverse ? "site-header--inverse" : ""}`}>
      <Link href="/" className="brand" aria-label="The UX Library home">
        <span className="brand-mark" aria-hidden="true">UX</span>
        <span>The UX Library</span>
      </Link>
      <div className="header-meta" aria-hidden="true">Vol. 01 · A field guide for curious designers</div>
      {onSearch ? (
        <button className="search-button" onClick={onSearch} aria-label="Search the library">
          <SearchIcon className="h-5 w-5" /><span>Search</span><kbd>/</kbd>
        </button>
      ) : (
        <Link href="/#library" className="search-button"><span>Browse all volumes</span></Link>
      )}
    </header>
  );
}
