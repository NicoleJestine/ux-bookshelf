# The UX Library

An immersive, responsive UX knowledge library where each discipline is presented as a collectible volume on a digital bookshelf.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validate

```bash
npm run typecheck
npm run build
```

## Architecture

- `data/books.ts` is the single content source for all 17 volumes.
- `components/library-home.tsx` owns search, filtering, shelves and the opening transition.
- `components/book-detail.tsx` renders reusable topic pages.
- `components/book-cover.tsx` creates all cover artwork with lightweight CSS.
- `app/book/[slug]/page.tsx` statically generates each book route.

## Accessibility

The experience includes keyboard navigation, visible focus, semantic landmarks, AA-conscious contrast, reduced-motion handling and responsive layouts. Content and interactions should still receive manual assistive-technology testing before production release.
