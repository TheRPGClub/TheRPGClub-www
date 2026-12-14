import { SHARE_CARD_SIZE } from "@/lib/share-card/metadata";
import { gameListCardResponse } from "@/components/game-lists/list-card-response";

// The per-list claim card (www#291): the bot's `/list view` unfurled —
// the name, the byline, the description and the first games' covers. The
// drawing lives in list-card-response, shared with the plain
// /lists/:id/opengraph-image route below it: Next points a file
// convention's tag at a hashed URL of its own, while the page's metadata
// names the plain path, and both must serve the same card.
export const size = SHARE_CARD_SIZE;
export const contentType = "image/png";

// No file-convention image is advertised: the page's metadata names the
// plain route's URL for a readable list, and an unreadable page keeps the
// root layout's generic card instead of referencing this list's image.
export function generateImageMetadata() {
  return [];
}

export default async function GameListOpengraphImage({ params }: { params: Promise<{ id: string }> }) {
  return gameListCardResponse((await params).id);
}
