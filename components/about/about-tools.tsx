import { TOOL_GROUPS, groupRepo, releaseUrl, type ToolGroup } from "@/lib/about";
import type { Versions } from "@/lib/patch-notes/versions";
import { AboutBand } from "@/components/about/about-band";
import { BrandMark } from "@/components/about/brand-mark";
import { LiveServiceStatus } from "@/components/about/live-service-status";

// "ver. x.y.z" at the heading's far right, linking to that version's GitHub
// Release; nothing while the repo has no version (or for Hosting and
// Original Data from, which have no repo).
function bandVersion(group: ToolGroup, versions: Versions | null) {
  const repo = groupRepo(group);
  const version = repo && versions?.[repo.key];
  if (!repo || !version) return undefined;
  return (
    <a
      href={releaseUrl(repo, version)}
      target="_blank"
      rel="noreferrer"
      data-slot="about-version"
      className="font-label rounded-[3px] text-sm text-faint-foreground transition-colors hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
    >
      ver. {version}
    </a>
  );
}

// The band's service status chip after its title: Site, API and Bot only
// (Hosting and Original Data from are run by others).
function bandStatus(group: ToolGroup) {
  const repo = groupRepo(group);
  return repo ? <LiveServiceStatus service={repo.key} /> : undefined;
}

// The Site, API, Bot, Hosting and Original Data from bands: each a section
// heading over its tools' brand marks, spread across the band, the Site,
// API and Bot with their status after the title (inside the page's
// ServiceStatusesProvider).
export function AboutTools({ versions }: { versions: Versions | null }) {
  return TOOL_GROUPS.map((group) => (
    <AboutBand key={group.key} title={group.title} count={bandStatus(group)} action={bandVersion(group, versions)}>
      <ul data-slot="about-marks" className="flex flex-wrap items-center justify-around gap-x-8 gap-y-8">
        {group.tools.map((tool) => (
          <li key={tool.name}>
            <BrandMark tool={tool} />
          </li>
        ))}
      </ul>
    </AboutBand>
  ));
}
