import { addOnRoom, type LineStop as Stop } from "@/lib/libraries/page";
import { cn } from "@/lib/utils";
import { LineGame } from "@/components/libraries/down-line/line-game";

// One stop of The Down line: the year (or Upcoming) on the rail, its bar of
// one cell per game with the viewer's completed cells filled from the rail
// side, then those played but not finished, the tally at the bar's end, then the year's covers in date order.
// The Upcoming stop is dashed throughout and out of the totals.
export function LineStop({ stop, first, marked }: { stop: Stop; first: boolean; marked: boolean }) {
  const titleId = `line-${stop.key}-title`;
  return (
    <section
      id={`line-${stop.key}`}
      aria-labelledby={titleId}
      data-slot="line-stop"
      data-upcoming={stop.upcoming || undefined}
      className="relative scroll-mt-4"
    >
      <span
        aria-hidden
        data-slot="line-rail"
        className={cn(
          "absolute bottom-0",
          first ? "top-6 @xl/line:top-5" : "top-0",
          stop.upcoming
            ? "left-[8.5px] border-l-[3px] border-dashed border-dim-foreground @xl/line:left-[12.5px]"
            : "left-[7px] w-1.5 bg-foreground @xl/line:left-[11px]",
        )}
      />
      <div className="relative flex h-12 items-center pl-7 @xl/line:h-10 @xl/line:pl-9">
        <span
          aria-hidden
          data-slot="line-stop-bead"
          className={cn(
            "absolute top-1/2 -left-px z-[1] size-[22px] -translate-y-1/2 rounded-full bg-background @xl/line:left-[3px]",
            stop.upcoming ? "border-[3px] border-dashed border-dim-foreground" : "border-4 border-foreground",
          )}
        />
        <h2
          id={titleId}
          data-slot="line-year"
          className={cn(
            "font-headline min-w-[70px] shrink-0 pr-2 leading-none @xl/line:min-w-[104px]",
            stop.upcoming ? "text-[1.35rem] text-dim-foreground @xl/line:text-[1.6rem]" : "text-[1.65rem] @xl/line:text-[2.3rem]",
          )}
        >
          {stop.label}
        </h2>
        <LineBar n={stop.games.length} done={stop.done ?? 0} played={stop.played ?? 0} upcoming={stop.upcoming} />
        <Tally stop={stop} />
      </div>
      <ol
        aria-label={stop.upcoming ? "Upcoming games, by date" : `${stop.label} games, in date order`}
        className="flex flex-wrap overflow-x-clip [overflow-clip-margin:8px] gap-x-2.5 gap-y-3.5 pt-1.5 pb-[22px] pl-[34px] [--cover:min(7rem,calc((100cqw_-_54px)_/_3))] @xl/line:gap-x-3 @xl/line:pt-3 @xl/line:pb-7 @xl/line:pl-[140px] @xl/line:[--cover:60px]"
      >
        {stop.games.map((game, i) => (
          <LineGame key={game.game_id} game={game} upcoming={stop.upcoming} marked={marked} room={addOnRoom(stop, i)} />
        ))}
      </ol>
    </section>
  );
}

// The year's bar: one cell per game on the line's shared scale, the
// completed cells filled from the rail side, then the played-not-finished
// ones (the Franchise legend's faint grey). Drawn only: the tally says it.
function LineBar({ n, done, played, upcoming }: { n: number; done: number; played: number; upcoming: boolean }) {
  return (
    <span
      aria-hidden
      data-slot="line-bar"
      data-upcoming={upcoming || undefined}
      style={{ "--n": n, "--d": done, "--p": played } as React.CSSProperties}
      className={cn(
        "relative h-3.5 w-[calc(var(--n)*var(--u)_-_var(--gap))] shrink-0 @xl/line:h-[18px]",
        upcoming
          ? "outline-[1.5px] -outline-offset-[1.5px] outline-dim-foreground outline-dashed"
          : "bg-[image:repeating-linear-gradient(90deg,var(--border-strong)_0_calc(var(--u)_-_var(--gap)),transparent_0_var(--u))]",
      )}
    >
      {played > 0 && (
        <i
          data-slot="line-bar-played"
          className="absolute inset-y-0 left-[calc(var(--d)*var(--u))] w-[calc(var(--p)*var(--u)_-_var(--gap))] bg-[image:repeating-linear-gradient(90deg,var(--faint-foreground)_0_calc(var(--u)_-_var(--gap)),transparent_0_var(--u))]"
        />
      )}
      {done > 0 && (
        <i
          data-slot="line-bar-fill"
          className="absolute inset-y-0 left-0 w-[calc(var(--d)*var(--u)_-_var(--gap))] bg-[image:repeating-linear-gradient(90deg,var(--highlight)_0_calc(var(--u)_-_var(--gap)),transparent_0_var(--u))]"
        />
      )}
    </span>
  );
}

// "10 games · 3 Add-ons · You 4" (the Add-ons only from the first width
// step); "3 · Out of totals" on the Upcoming stop.
function Tally({ stop }: { stop: Stop }) {
  const count = stop.games.length;
  return (
    <p data-slot="line-tally" className="font-label ml-3 text-[0.76rem] whitespace-nowrap text-dim-foreground @xl/line:text-[0.82rem]">
      {stop.upcoming ? count : `${count} ${count === 1 ? "game" : "games"}`}
      {stop.addOns > 0 && (
        <span className="hidden @xl/line:inline">
          {" · "}
          {stop.addOns} {stop.addOns === 1 ? "Add-on" : "Add-ons"}
        </span>
      )}
      {stop.upcoming && " · Out of totals"}
      {stop.done !== null && (
        <>
          {" · "}
          <span data-slot="line-tally-you" data-none={stop.done === 0 || undefined} className={stop.done ? "text-highlight" : "text-faint-foreground"}>
            You <span className="sr-only">completed </span>
            {stop.done}
          </span>
        </>
      )}
    </p>
  );
}
