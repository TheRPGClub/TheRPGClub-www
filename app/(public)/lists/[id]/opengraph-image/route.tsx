import { gameListCardResponse } from "@/components/game-lists/list-card-response";

// The plain /lists/:id/opengraph-image the page's metadata names
// (lib/game-lists/og): Next 16 serves a file convention only at its
// hashed URL, so this route serves the same card at the plain path.
// The drawing (and its generic fallback) is list-card-response's.
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return gameListCardResponse((await params).id);
}
