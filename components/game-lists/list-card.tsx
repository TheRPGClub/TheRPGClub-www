import type { GameListCardPlan } from "@/lib/game-lists/og";
import { ShareCardBrand } from "@/components/share-card/card-brand";
import { Footer, type Look } from "@/components/share-card/card-parts";

// The per-list claim card (www#291), drawn by ImageResponse at 1200x630 in
// plain inline styles (no stylesheet, flexbox only), mirroring the bot's
// `/list view` by fields: the list's name, its byline, its description,
// then the shelf of its first games' covers. A list nobody may read draws
// the generic brand card and nothing of the list's own.
export function GameListCard({
  plan,
  shelf,
  logoSrc,
  palette,
  fonts,
}: Look & {
  plan: GameListCardPlan;
  // The plan's covers inlined as data URLs, in shelf order.
  shelf: { title: string; src: string }[];
  logoSrc: string;
}) {
  if (plan.kind === "generic") return <ShareCardBrand logoSrc={logoSrc} palette={palette} fonts={fonts} />;
  const nameSize = plan.name.length > 32 ? 54 : plan.name.length > 16 ? 64 : 78;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px 48px",
        background: palette.background,
        color: palette.foreground,
        fontFamily: fonts.body,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: fonts.headline,
            fontSize: nameSize,
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          {plan.name}
        </span>
        <span
          style={{
            marginTop: 20,
            fontFamily: fonts.label,
            fontWeight: 800,
            fontSize: 27,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: palette.dimForeground,
          }}
        >
          {plan.byline}
        </span>
        {plan.description && (
          <span
            style={{
              marginTop: 24,
              width: 980,
              fontSize: 29,
              fontWeight: 500,
              lineHeight: 1.35,
              color: palette.dimForeground,
            }}
          >
            {plan.description}
          </span>
        )}
      </div>
      {shelf.length > 0 ? (
        <div style={{ display: "flex", gap: 18 }}>
          {shelf.map((cover) => (
            // eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain img, not next/image
            <img
              key={cover.title}
              src={cover.src}
              width={172}
              height={210}
              alt=""
              style={{ objectFit: "cover", borderRadius: 4 }}
            />
          ))}
        </div>
      ) : (
        <Footer palette={palette} fonts={fonts} logoSrc={logoSrc} logoSize={56} fontSize={22} text="The RPG Club" />
      )}
    </div>
  );
}
