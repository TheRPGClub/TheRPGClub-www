import type { Metadata } from "next";
import { libraryTitle, loadLibraryRoute, type SearchParams } from "@/lib/libraries/route";
import { LibraryView } from "@/components/libraries/library-view";

// /platforms/:id (spec api#539, ticket www#279): a Platform's Library as
// The Down line. `?view=progress` opens Progress for everyone the
// `library_progress` Feature is open to.

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return { title: await libraryTitle("platform", (await params).id) };
}

export default async function PlatformPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return <LibraryView {...await loadLibraryRoute("platform", (await params).id, searchParams)} />;
}
