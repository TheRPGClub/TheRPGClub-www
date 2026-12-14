import { ImageResponse } from "next/og";
import { fetchGameList } from "@/lib/game-lists/api";
import { planGameListCard, type GameListCardPlan } from "@/lib/game-lists/og";
import { inlineCovers, loadShareCardFonts, loadShareCardLogo } from "@/lib/share-card/assets";
import { SHARE_CARD_SIZE } from "@/lib/share-card/metadata";
import { SHARE_CARD_FONTS, SHARE_CARD_PALETTE } from "@/lib/share-card/palette";
import { GameListCard } from "@/components/game-lists/list-card";

// The per-list claim card as a response, shared by the two routes that
// serve it: the file convention (opengraph-image.tsx, whose tag Next
// points at a hashed URL) and the plain /lists/:id/opengraph-image route
// the page's metadata names (lib/game-lists/og), which Next 16 does not
// serve for the convention file alone. Read as the viewer (a crawler
// carries no cookie, so as a Visitor): a list nobody may read, and any
// failure drawing its card, gets the generic brand card on a short cache,
// never the list's own words or covers. A readable list with no covers
// still draws its text card. If even the brand card can't be drawn, a 503
// on a one-minute cache (app/share-card).

const LIST_CACHE = "public, max-age=300, s-maxage=300";
const GENERIC_CACHE = "public, max-age=60, s-maxage=60";

// Rendered to bytes before the response goes out, so a failed render can
// still fall back instead of streaming a broken image under a long cache.
async function render(
  plan: GameListCardPlan,
  shelf: { title: string; src: string | null }[],
): Promise<ArrayBuffer> {
  const [fonts, logoSrc] = await Promise.all([loadShareCardFonts(), loadShareCardLogo()]);
  const image = new ImageResponse(
    <GameListCard
      plan={plan}
      shelf={shelf}
      logoSrc={logoSrc}
      palette={SHARE_CARD_PALETTE}
      fonts={SHARE_CARD_FONTS}
    />,
    { ...SHARE_CARD_SIZE, fonts },
  );
  return image.arrayBuffer();
}

function png(body: ArrayBuffer, cacheControl: string) {
  return new Response(body, {
    headers: { "Content-Type": "image/png", "Cache-Control": cacheControl },
  });
}

export async function gameListCardResponse(id: string): Promise<Response> {
  const plan = planGameListCard(await fetchGameList(Number.parseInt(id, 10)));
  if (plan.kind === "list") {
    try {
      return png(await render(plan, await inlineCovers(plan.covers)), LIST_CACHE);
    } catch (error) {
      console.error("game list card: list card failed, sending the brand card", error);
    }
  }
  try {
    return png(await render({ kind: "generic" }, []), GENERIC_CACHE);
  } catch (error) {
    console.error("game list card: brand card failed", error);
    return new Response("Game List card unavailable", {
      status: 503,
      headers: { "Content-Type": "text/plain", "Cache-Control": GENERIC_CACHE, "Retry-After": "60" },
    });
  }
}
