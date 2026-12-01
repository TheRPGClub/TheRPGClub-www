import { REPOS, licenseLabel, repoUrl } from "@/lib/about";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { AboutBand } from "@/components/about/about-band";
import { TechIcon } from "@/components/about/tech-icon";

// The three repos first: each its GitHub mark and name, linking to the repo,
// with its name and what it is in a tooltip (and its accessible name); one
// licence for all three at the right of the heading.
export function AboutRepos() {
  return (
    <AboutBand
      title="Open source repositories"
      action={<span data-slot="about-license" className="font-label text-sm text-faint-foreground">{licenseLabel()}</span>}
    >
      <ul
        data-slot="about-repos"
        className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-around sm:gap-x-8 sm:gap-y-8"
      >
        {REPOS.map((repo) => (
          <li key={repo.key}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={repoUrl(repo)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${repo.slug}: ${repo.role}`}
                    className="flex items-center gap-4 rounded-[3px] transition-colors hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
                  >
                    <TechIcon icon="github" size={48} />
                    <span className="text-lg font-semibold">{repo.slug}</span>
                  </a>
                }
              />
              <TooltipContent>
                <span className="flex max-w-[16rem] flex-col gap-0.5 py-0.5">
                  <span className="font-semibold">{repo.slug}</span>
                  <span>{repo.role}</span>
                </span>
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </AboutBand>
  );
}
