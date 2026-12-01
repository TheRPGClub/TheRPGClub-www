import Link from "next/link";
import { ABOUT_INTRO, type DeveloperLink } from "@/lib/about";
import { PageHeader } from "@/components/templates/page-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AboutDevelopers } from "@/components/about/about-developers";
import { AboutRepos } from "@/components/about/about-repos";

export interface AboutPageProps {
  // The newest published Patch, when the reader can open Patch Notes.
  latestPatch: { number: number; href: string } | null;
  developers: readonly DeveloperLink[];
}

// About (spec api#535): what the club's website and bot are, where the code
// lives and who makes them. From the top: the header, the open source
// repositories, the tool bands, and the developers. Its own tooltip
// provider gives a Visitor's public frame the app shell's instant tooltips.
export function AboutPage({ latestPatch, developers }: AboutPageProps) {
  return (
    <TooltipProvider>
      <div className="space-y-14 pb-16">
        <PageHeader
          title="About"
          description={ABOUT_INTRO}
          wideDescription
          count={
            latestPatch && (
              <Link href={latestPatch.href} className="transition-colors hover:text-highlight">
                Latest: Patch {latestPatch.number}
              </Link>
            )
          }
        />
        <AboutRepos />
        {/* www#273: the Site, API, Bot, Hosting and Original Data from bands
            (each an AboutBand) go here, between the repos and Developers. */}
        <AboutDevelopers developers={developers} />
      </div>
    </TooltipProvider>
  );
}
