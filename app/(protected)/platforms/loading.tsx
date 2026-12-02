import { LibraryIndexSkeleton } from "@/components/libraries/index/library-index-skeleton";

// /platforms while it renders. A Platform's own page has its own (platforms/[id]).
export default function Loading() {
  return <LibraryIndexSkeleton label="Platforms" />;
}
