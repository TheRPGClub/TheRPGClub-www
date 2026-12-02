import { LibraryIndexSkeleton } from "@/components/libraries/index/library-index-skeleton";

// /companies while it renders. A Company's own page has its own (companies/[id]).
export default function Loading() {
  return <LibraryIndexSkeleton label="Companies" />;
}
