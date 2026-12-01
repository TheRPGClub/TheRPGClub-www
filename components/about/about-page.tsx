import Link from "next/link";
import { ABOUT_INTRO, type DeveloperLink } from "@/lib/about";
import { PageHeader } from "@/components/templates/page-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AboutDevelopers } from "@/components/about/about-developers";
import { AboutRepos } from "@/components/about/about-repos";
import { AboutTools } from "@/components/about/about-tools";
import type { Versions } from "@/lib/patch-notes/versions";

export interface AboutPageProps {
  // The newest published Patch, when the reader can open Patch Notes.
  latestPatch: { number: number; href: string } | null;
  // The running versions (null until versioning starts or when the read
  // fails): each of the Site, API and Bot bands shows its own.
  versions: Versions | null;
  developers: readonly DeveloperLink[];
}

// About (spec api#535): what the club's website and bot are, where the code
// lives and who makes them. From the top: the header, the open source
// repositories, the tool bands, and the developers. Its own tooltip
// provider gives a Visitor's public frame the app shell's instant tooltips.
export function AboutPage({ latestPatch, versions, developers }: AboutPageProps) {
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
        <AboutTools versions={versions} />
        <AboutDevelopers developers={developers} />
      </div>
    </TooltipProvider>
  );
}
