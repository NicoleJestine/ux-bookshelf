import { LibraryHome } from "@/components/library-home";
import { books } from "@/data/books";

export default function Home() {
  return <LibraryHome books={books} />;
}
