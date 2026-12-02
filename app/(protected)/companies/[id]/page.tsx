import type { Metadata } from "next";
import { libraryTitle, loadLibraryRoute, type SearchParams } from "@/lib/libraries/route";
import { LibraryView } from "@/components/libraries/library-view";

// /companies/:id (spec api#539, ticket www#279): a Company's Library as
// The Down line, in the role the switch picks (`?role=all|published`;
// Developed by default). `?view=progress` opens Progress for everyone the
// `library_progress` Feature is open to.

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return { title: await libraryTitle("company", (await params).id) };
}

export default async function CompanyPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return <LibraryView {...await loadLibraryRoute("company", (await params).id, searchParams)} />;
}
