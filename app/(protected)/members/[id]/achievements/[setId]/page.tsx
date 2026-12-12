import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { getSession, requireFeature } from "@/lib/session";
import { PreviewBadge } from "@/components/feature/preview-badge";
import type { AchievementSetDetail, ApiSingle } from "@/lib/api/types";
import {
  PROVIDER_LABEL,
  memberName,
  setTitle,
  viewFromSetAchievement,
} from "@/lib/achievements";
import {
  headlineAchievement,
  parseSetPageView,
  slotted,
} from "@/lib/achievements/set-page";
import { getSetTint } from "@/lib/achievements/tint";
import { setDetailPath } from "@/lib/member-achievements";
import { fetchAchievementSummary } from "@/lib/member-achievements-server";
import { isAdminOrAbove } from "@/lib/staff";
import { AchievementList } from "@/components/achievements/achievement-list";
import { SetHeader } from "@/components/achievements/set-page/set-header";
import { SetGameLinkPanel } from "@/components/achievements/set-page/set-game-link-panel";
import { SetEmpty } from "@/components/achievements/set-page/set-empty";
import { SetSpread } from "@/components/achievements/set-page/set-spread";
import { DetailSection, DetailTemplate } from "@/components/templates/detail-template";

// One Achievement Set through a member's eyes, as a two-page spread in the
// member's binder: the masthead (title on the game tint, the monumental
// earned / total, the last Unlock), then the spread with its three views,
// CHECKLIST (default), RARITY and TIMELINE, picked with `?view=`. Hidden
// Achievements stay blurred until the viewer has unlocked them. Removed
// Achievements the member unlocked close the page.

export default async function MemberAchievementSetPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string; setId: string }>;
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const [{ id, setId }, query] = await Promise.all([params, searchParams]);
  if (!/^\d+$/.test(setId)) notFound();
  const view = parseSetPageView(query.view);

  const [features, session, summary, res] = await Promise.all([
    requireFeature("achievement_hub"),
    getSession(),
    fetchAchievementSummary(id),
    apiFetch(setDetailPath(setId, id), { cache: "no-store" }),
  ]);
  // The hub is opt-in: like the achievements page, a member with no Linked
  // Account has no set pages, except for the member themselves.
  if (summary.status === "none" && session?.principal.discord_id !== id) {
    notFound();
  }
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Achievement Set ${setId} failed to load (${res.status})`);
  const { data: set }: ApiSingle<AchievementSetDetail> = await res.json();

  const displayName = set.user ? memberName(set.user) : id;
  const items = slotted(set.achievements.map((a) => viewFromSetAchievement(a, set.provider)));
  const removed = set.removed_achievements.map((a) =>
    viewFromSetAchievement(a, set.provider),
  );
  const headline = headlineAchievement(items, set.provider);
  const tint = await getSetTint({
    coverUrl: set.game?.cover_url,
    iconUrl: set.icon_url,
    setId: set.id,
  });
  const basePath = `/members/${id}/achievements/${setId}`;

  return (
    <DetailTemplate
      className="flex flex-col gap-8"
      hero={
        <SetHeader
          set={set}
          tint={tint}
          userId={id}
          displayName={displayName}
          badge={features.preview("achievement_hub") && <PreviewBadge />}
        />
      }
    >
      {isAdminOrAbove(session?.membership) && (
        <SetGameLinkPanel setId={set.id} game={set.game} setPagePath={basePath} />
      )}

      {items.length > 0 ? (
        <SetSpread
          view={view}
          basePath={basePath}
          items={items}
          tint={tint}
          title={setTitle(set)}
          providerLabel={PROVIDER_LABEL[set.provider]}
          memberName={displayName}
          headline={headline ? { id: headline.item.view.id, reason: headline.reason } : null}
        />
      ) : (
        <SetEmpty />
      )}

      {removed.length > 0 && (
        <DetailSection
          id="set-removed"
          title="Removed"
          count={`${removed.length} no longer in the set`}
          className="space-y-4"
        >
          <AchievementList items={removed} label="Removed achievements" />
        </DetailSection>
      )}
    </DetailTemplate>
  );
}
