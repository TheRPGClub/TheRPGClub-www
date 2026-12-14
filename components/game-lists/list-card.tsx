import { shelfRows, type GameListCardPlan } from "@/lib/game-lists/og";
import { ShareCardBrand } from "@/components/share-card/card-brand";
import { Footer, type Look } from "@/components/share-card/card-parts";

// The per-list claim card (www#291), drawn by ImageResponse at 1200x630 in
// plain inline styles (no stylesheet, flexbox only), mirroring the bot's
// `/list view` shelf and byline: the list's name, its byline, its
// description clamped to two lines, then the first page's games in
// balanced rows of portrait tiles on wooden planks, coverless games as
// title tiles. A list nobody may read draws the generic brand card.
const SHELF_BG = "rgb(23, 22, 28)";
const PLANK = "#6b4a2b";
const PLANK_EDGE = "#8d6640";
const TITLE_BG = "#2a2932";
const TITLE_TEXT = "#e8e4dc";
const TILE_GAP = 16;
const PLANK_HEIGHT = 10;
const ROW_GAP = 16;
const PAD_Y = 32;

type Tile = { title: string; src: string | null };

function Plank({ width }: { width: number }) {
  const style = {
    width: width + TILE_GAP, height: PLANK_HEIGHT, background: PLANK, borderRadius: 5,
    borderTop: `3px solid ${PLANK_EDGE}`,
  };
  return <div style={style} />;
}

function ShelfTile({ tile, width, height, fonts }: { tile: Tile; width: number; height: number; fonts: Look["fonts"] }) {
  if (tile.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain img, not next/image
      <img src={tile.src} width={width} height={height} alt="" style={{ objectFit: "cover", borderRadius: 6 }} />
    );
  }
  const size = Math.max(11, Math.round(width * 0.105) - (tile.title.length > 36 ? 3 : tile.title.length > 24 ? 1 : 0));
  return (
    <div
      style={{
        width, height, background: TITLE_BG, borderRadius: 6, display: "flex",
        alignItems: "center", justifyContent: "center", padding: 12, overflow: "hidden",
      }}
    >
      <span style={{ fontFamily: fonts.body, fontSize: size, lineHeight: 1.25, textAlign: "center", color: TITLE_TEXT }}>
        {tile.title}
      </span>
    </div>
  );
}

export function GameListCard({
  plan,
  shelf,
  logoSrc,
  palette,
  fonts,
}: Look & {
  plan: GameListCardPlan;
  // The plan's tiles inlined as data URLs, aligned tile for tile; a null
  // src (coverless, or a cover that would not load) draws a title tile.
  shelf: Tile[];
  logoSrc: string;
}) {
  if (plan.kind === "generic") return <ShareCardBrand logoSrc={logoSrc} palette={palette} fonts={fonts} />;
  const nameSize = plan.name.length > 32 ? 44 : plan.name.length > 16 ? 54 : 64;
  const nameLines = plan.name.length > 32 ? 2 : 1;
  // Tiles shrink to leave the heading, byline and two description lines
  // standing room in the fixed canvas, however many rows the shelf needs.
  const rows = shelfRows(shelf);
  const textHeight = nameLines * Math.round(nameSize * 0.95) + 38 + (plan.description ? 76 : 0);
  const rowsHeight = 630 - PAD_Y * 2 - textHeight - 18 - 32;
  const rowBudget = rows.length ? (rowsHeight - (rows.length - 1) * ROW_GAP) / rows.length : 0;
  const tileHeight = Math.max(90, Math.min(260, Math.floor(rowBudget - PLANK_HEIGHT)));
  const tileWidth = Math.round((tileHeight * 3) / 4);
  return (
    <div
      style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: `${PAD_Y}px 56px`, background: palette.background,
        color: palette.foreground, fontFamily: fonts.body,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: fonts.headline, fontSize: nameSize, lineHeight: 0.95, textTransform: "uppercase",
            height: nameLines * Math.round(nameSize * 0.95), overflow: "hidden",
          }}
        >
          {plan.name}
        </span>
        <span
          style={{
            marginTop: 12, fontFamily: fonts.label, fontWeight: 800, fontSize: 23, letterSpacing: "0.08em",
            textTransform: "uppercase", color: palette.dimForeground,
          }}
        >
          {plan.byline}
        </span>
        {plan.description && (
          <span
            style={{
              marginTop: 14, width: 1040, fontSize: 24, fontWeight: 500, lineHeight: 1.3,
              height: 62, overflow: "hidden", color: palette.dimForeground,
            }}
          >
            {plan.description}
          </span>
        )}
      </div>
      {shelf.length > 0 ? (
        <div
          style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: ROW_GAP, marginTop: 18,
            padding: "16px 20px", background: SHELF_BG, borderRadius: 8,
          }}
        >
          {rows.map((row, at) => (
            <div key={at} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ display: "flex", gap: TILE_GAP }}>
                {row.map((tile, column) => (
                  <ShelfTile key={`${tile.title}-${column}`} tile={tile} width={tileWidth} height={tileHeight} fonts={fonts} />
                ))}
              </div>
              <Plank width={row.length * tileWidth + (row.length - 1) * TILE_GAP} />
            </div>
          ))}
        </div>
      ) : (
        <Footer palette={palette} fonts={fonts} logoSrc={logoSrc} logoSize={56} fontSize={22} text="The RPG Club" />
      )}
    </div>
  );
}
