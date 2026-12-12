"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShieldCheck, TriangleAlert } from "lucide-react";
import type { Game, GameSummary } from "@/lib/api/types";
import {
  linkAchievementSetGameAction,
  unlinkAchievementSetGameAction,
} from "@/app/actions/achievement-links";
import { GamePicker } from "@/components/member/game-picker";
import { GameCover } from "@/components/issue/game-cover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// The Staff Panel (design pick, 2026-12-12): an Admin's own department
// between the masthead and the spread, stating which GameDB game this
// Achievement Set is linked to. Picking a search result links straight away;
// unlinking asks first. Only mounted for Admins and Superadmins.
export function SetGameLinkPanel({
  setId,
  game,
  setPagePath,
}: {
  setId: number;
  game: GameSummary | null;
  setPagePath: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Remounts the picker to clear it after a link lands; a failed link keeps
  // its pick on show beside the refusal.
  const [pickerKey, setPickerKey] = useState(0);
  const year = game?.initial_release_date?.match(/^\d{4}/)?.[0] ?? null;

  const link = async (picked: Game) => {
    if (pending) return;
    setPending(true);
    setError(null);
    const result = await linkAchievementSetGameAction(setId, picked.game_id, setPagePath);
    setPending(false);
    if (!result.ok) {
      setError(result.error ?? "Couldn't link that GameDB game. Try again.");
      return;
    }
    setPickerKey((k) => k + 1);
    router.refresh();
  };

  const unlink = async () => {
    if (pending) return;
    setPending(true);
    setError(null);
    const result = await unlinkAchievementSetGameAction(setId, setPagePath);
    setPending(false);
    if (!result.ok) {
      setError(result.error ?? "Couldn't unlink that GameDB game. Try again.");
      return;
    }
    setConfirming(false);
    setPickerKey((k) => k + 1);
    router.refresh();
  };

  const keepLink = () => {
    setConfirming(false);
    setError(null);
  };

  return (
    <section data-slot="set-game-link-panel" aria-labelledby="set-game-link-title" className="rounded-md border border-border bg-card px-5 pt-5 pb-[18px] sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-foreground pb-3">
        <h2 id="set-game-link-title" className="font-headline text-[1.45rem] leading-none">Linked GameDB game</h2>
        <Badge tone="outline"><ShieldCheck aria-hidden />Admins only</Badge>
      </header>
      <div className="grid gap-6 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-8">
        {game ? (
          <div className="flex min-w-0 items-start gap-4">
            <GameCover title={game.title} coverUrl={game.cover_url} className="w-[72px]" fallbackClassName="p-1.5 text-[1.05rem]" />
            <div className="min-w-0">
              <p className="text-xl leading-snug font-semibold">
                <Link href={`/games/${game.game_id}`} className="underline decoration-border-strong underline-offset-4 hover:text-highlight hover:decoration-highlight">{game.title}</Link>
              </p>
              {year && <p className="mt-0.5 text-sm text-faint-foreground">{year}</p>}
            </div>
          </div>
        ) : (
          <div className="rounded-md border-[1.5px] border-dashed border-border-strong px-4 py-4">
            <p className="font-semibold">Not linked to a GameDB game</p>
            <p className="mt-1.5 max-w-[44ch] text-sm text-dim-foreground">This Achievement Set has no GameDB game, so it has no game page and Steam imports cannot match it. Pick one to link it.</p>
          </div>
        )}
        <div className="min-w-0">
          <p className="font-label mb-2 text-sm text-faint-foreground">{game ? "Link a different GameDB game" : "Find the GameDB game"}</p>
          <GamePicker key={pickerKey} compact placeholder="Search GameDB…" onPick={(picked) => void link(picked)} />
          <p className="mt-2 text-[0.85rem] text-faint-foreground">{game ? "Picking a game moves the link straight away." : "Picking a game links this set to it straight away."}</p>
        </div>
      </div>
      {error && <p role="alert" className="pb-4 text-sm text-destructive">{error}</p>}
      {game && (confirming ? (
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <TriangleAlert aria-hidden className="size-5 shrink-0 text-destructive" />
          <p className="min-w-0 flex-1 text-[0.95rem]"><strong>Unlink {game.title}</strong> from this Achievement Set? <span className="text-faint-foreground">The set will show as not linked; its Achievements and Unlocks stay as they are.</span></p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={pending} onClick={keepLink}>Keep link</Button>
            <Button variant="destructive-solid" disabled={pending} onClick={() => void unlink()}>{pending ? "Unlinking…" : "Unlink"}</Button>
          </div>
        </div>
      ) : (
        <footer className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <p className="text-sm text-faint-foreground">Steam imports use this link.</p>
          <span className="flex-1" />
          <Button variant="destructive-outline" disabled={pending} onClick={() => setConfirming(true)} className="w-full sm:w-auto">Unlink from {game.title}</Button>
        </footer>
      ))}
      {!game && (
        <footer className="border-t border-border pt-4">
          <p className="text-sm text-faint-foreground">A wrong pick can be changed again any time. Unlinking is the panel&rsquo;s foot button once linked.</p>
        </footer>
      )}
    </section>
  );
}
