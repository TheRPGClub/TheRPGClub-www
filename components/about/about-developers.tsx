import Link from "next/link";
import type { DeveloperLink } from "@/lib/about";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SectionHeading } from "@/components/templates/page-header";

const FEEDBACK_PATH = "/feedback";

// A member page is a route in this app (next/link); a GitHub profile opens
// in a new tab, as the repo and tool links do.
const NEW_TAB = { target: "_blank", rel: "noreferrer" };

function Developer({ dev }: { dev: DeveloperLink }) {
  const internal = dev.href.startsWith("/");
  const Anchor = internal ? Link : "a";
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Anchor
            href={dev.href}
            {...(internal ? {} : NEW_TAB)}
            aria-label={`${dev.name}, ${dev.role}`}
            data-slot="about-developer"
            className="group/dev flex items-center gap-3 rounded-[3px] transition-colors hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- a GitHub or Discord avatar at a fixed size; the optimiser adds nothing */}
            <img
              src={dev.avatar}
              alt=""
              width={72}
              height={72}
              className="size-18 shrink-0 rounded-full bg-muted ring-2 ring-transparent transition-shadow group-hover/dev:ring-highlight"
            />
            {dev.name}
          </Anchor>
        }
      />
      <TooltipContent>{dev.role}</TooltipContent>
    </Tooltip>
  );
}

function FeedbackLine() {
  return (
    <p className="text-dim-foreground">
      Want to help, or found a bug?{" "}
      <Link
        href={FEEDBACK_PATH}
        className="font-semibold text-foreground underline decoration-border-strong underline-offset-4 hover:text-highlight"
      >
        Tell us on the Feedback Board
      </Link>
    </p>
  );
}

// The page's close: one centred line, "Made by (avatar) merph518 & (avatar)
// Xer", each name's role in a tooltip, then where to help or report a bug
// for a reader who can open the Feedback Board.
export function AboutDevelopers({
  developers,
  canOpenFeedback,
}: {
  developers: readonly DeveloperLink[];
  canOpenFeedback: boolean;
}) {
  return (
    <section data-slot="about-developers" className="space-y-8">
      <SectionHeading title="Developers" />
      <div className="flex flex-col items-center gap-6 py-4 text-center">
        <p className="font-headline flex flex-col items-center justify-center gap-x-4 gap-y-3 text-4xl sm:flex-row sm:flex-wrap sm:text-5xl">
          <span>Made by</span>
          {developers.map((dev, i) => (
            <span key={dev.href} className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              {i > 0 && <span className="text-faint-foreground">&amp;</span>}
              <Developer dev={dev} />
            </span>
          ))}
        </p>
        {canOpenFeedback && <FeedbackLine />}
      </div>
    </section>
  );
}
