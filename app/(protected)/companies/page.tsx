import type { Metadata } from "next";
import { loadLibraryIndex } from "@/lib/libraries/index-route";
import { LibraryIndex } from "@/components/libraries/index/library-index";

// /companies (spec api#539, ticket www#282): every Company with games in GameDB as
// a wall of name plates (design pick www#277).

export const metadata: Metadata = { title: "Companies" };

export default async function CompaniesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <LibraryIndex {...await loadLibraryIndex("company", searchParams)} />;
}
