import Link from "next/link";
import { elsewhereLabel, type LineGame as Game } from "@/lib/libraries/page";
import { cn } from "@/lib/utils";
import { GameCover } from "@/components/issue/game-cover";
import { LineAddOns } from "@/components/libraries/down-line/line-add-ons";

// One game on The Down line: its cover (a link to the game; the title
// fallback without art), ringed when the viewer completed it here, with a
// chip naming the Platform when they beat it elsewhere instead. An Upcoming
// game is dimmed with its date under it. Its Add-ons hang below, their
// names running on under the next covers as far as `room` allows (two
// covers at most on a phone), so they never meet another game's names.
export function LineGame({ game, upcoming, marked, room }: { game: Game; upcoming: boolean; marked: boolean; room: number }) {
  const elsewhere = game.elsewhere[0];
  return (
    <li data-slot="line-game" className="relative w-(--cover) shrink-0">
      <Link
        href={`/games/${game.game_id}`}
        className="block w-(--cover) rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
      >
        <span
          data-slot="line-cover"
          data-done={game.done || undefined}
          data-upcoming={upcoming || undefined}
          className={cn("relative block rounded-[2px]", game.done && "outline-2 outline-offset-2 outline-highlight", upcoming && "opacity-55 grayscale-[0.4]")}
        >
          <GameCover
            title={game.title}
            coverUrl={game.cover_url}
            alt={game.title}
            className="w-full shadow-[0_4px_10px_rgb(0_0_0/0.4)]"
            fallbackClassName="p-1 text-[0.85rem] @xl/line:text-[0.6rem]"
          />
          {elsewhere && (
            <em
              data-slot="line-elsewhere"
              title={`Completed on ${game.elsewhere.map((p) => p.name).join(", ")}`}
              className="font-label absolute top-1 left-1 z-[2] max-w-[calc(100%-0.5rem)] truncate rounded-[2px] bg-background/80 px-[3px] py-0.5 text-[0.58rem] leading-none tracking-[0.06em] text-dim-foreground not-italic ring-1 ring-dim-foreground/35 ring-inset"
            >
              {elsewhereLabel(elsewhere)}
            </em>
          )}
        </span>
        {marked && (game.done || elsewhere) && (
          <span className="sr-only">
            {game.done ? ", completed here" : `, completed on ${game.elsewhere.map((p) => p.name).join(", ")}`}
          </span>
        )}
      </Link>
      {game.when && (
        <time data-slot="line-when" className="font-label mt-1.5 block text-[0.72rem] leading-none text-faint-foreground">
          {game.when}
        </time>
      )}
      {game.addOns.length > 0 && <LineAddOns addOns={game.addOns} parent={game.title} room={room} />}
    </li>
  );
}
