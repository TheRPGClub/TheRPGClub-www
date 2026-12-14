import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchGameList } from "@/lib/game-lists/api";
import { gameListMetadata } from "@/lib/game-lists/og";
import { appShellProps } from "@/lib/app-shell";
import { canStartFromList } from "@/lib/challenges/start-from";
import { discordInviteUrl } from "@/lib/discord-invite";
import { featureView } from "@/lib/features";
import { getSession } from "@/lib/session";
import { discordSignInUrl } from "@/lib/sign-in";
import { isModeratorOrAbove } from "@/lib/staff";
import { PreviewBadge } from "@/components/feature/preview-badge";
import { ListBoard } from "@/components/game-lists/page/list-board";
import { PublicFrame } from "@/components/landing/public-frame";
import { AppShell } from "@/components/shell/app-shell";

// One Game List, with its editor inline for whoever may change it. It lives
// outside the protected group so a Visitor (or Discord's crawler) can read
// a list the API lets them see, and serves both frames itself as Club
// History does: a Visitor gets the public top bar, a Member the app shell.
// A list the viewer may not read (another member's Private list) is not
// found; its owner (staff, for a club list) may start a Challenge from it,
// unless it already feeds one: then the page links that Challenge instead.
//
// The link unfurls per-list (lib/game-lists/og): a readable list carries
// its own title, description and claim card; an unreadable one only the
// generic title, inheriting the root layout's card.

type Params = { params: Promise<{ id: string }> };

// Read when the module loads, as Club History does: no dead Join the Discord.
const INVITE = discordInviteUrl();

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  return gameListMetadata(await fetchGameList(Number.parseInt(id, 10)), process.env);
}

export default async function GameListPage({ params }: Params) {
  const { id } = await params;
  // The read doesn't need the session, so it starts alongside the gate.
  const [session, list] = await Promise.all([
    getSession(),
    fetchGameList(Number.parseInt(id, 10)),
  ]);
  const features = featureView(session?.features);
  if (session && !features.canOpen("game_lists")) notFound();
  if (!list) notFound();
  const viewer = session
    ? { id: session.principal.discord_id, staff: isModeratorOrAbove(session.membership) }
    : null;
  const challenges = viewer !== null && features.canOpen("challenges");
  const canStart = viewer !== null && challenges && canStartFromList(list, viewer);
  const board = (
    <ListBoard
      key={list.id}
      initial={list}
      isOwner={viewer !== null && list.owner?.user_id === viewer.id}
      now={new Date().toISOString()}
      badge={features.preview("game_lists") && <PreviewBadge />}
      startChallengeHref={canStart ? `/challenges/new?list=${list.id}` : null}
      challengeHref={challenges && list.challenge ? `/challenges/${list.challenge.id}` : null}
    />
  );
  if (!session) {
    const path = `/lists/${list.id}`;
    return (
      <PublicFrame current={path} signInHref={discordSignInUrl(path)} inviteHref={INVITE}>
        {board}
      </PublicFrame>
    );
  }
  return <AppShell {...await appShellProps(session)}>{board}</AppShell>;
}
