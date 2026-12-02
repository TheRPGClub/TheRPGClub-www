import Link from "next/link";
import type { GameRelations } from "@/lib/api/types";
import { DetailsList, type Fact } from "@/components/games/game-page/details-list";
import { companyRoleFor, libraryHref } from "@/lib/libraries/page";

// The row's Details: the game's IGDB relations (genres, platforms,
// companies...), each left out when empty. Its dates live in Releases.
// Franchises, Platforms and Companies link to their pages, a Company's in
// the role it holds here (a Publisher's opens on Published).
export function GameDetails({ relations }: { relations: GameRelations | null }) {
  const facts = relations ? relationFacts(relations) : [];
  if (facts.length === 0) return null;
  return <DetailsList facts={facts} />;
}

function joinNames(items: { name: string }[]): string | null {
  return items.length ? items.map((i) => i.name).join(", ") : null;
}

function relationFacts(relations: GameRelations): Fact[] {
  const rows: [string, string | null][] = [
    ["Genres", joinNames(relations.genres)],
    ["Themes", joinNames(relations.themes)],
    ["Game modes", joinNames(relations.modes)],
    ["Perspectives", joinNames(relations.perspectives)],
  ];
  // The Franchises link to their pages and IGDB's collection reads "Series"
  // (plain text: a Series has no page), first, as the design (www#168) has.
  const facts: Fact[] = [];
  if (relations.franchises.length > 0) {
    facts.push({
      label: relations.franchises.length === 1 ? "Franchise" : "Franchises",
      value: <NameLinks links={relations.franchises.map((f) => ({ key: f.franchise_id, href: `/franchises/${f.franchise_id}`, name: f.name }))} />,
    });
  }
  if (relations.collection) facts.push({ label: "Series", value: relations.collection.name });
  facts.push(
    ...rows
      .filter((row): row is [string, string] => !!row[1])
      .map(([label, value]) => ({ label, value })),
  );
  if (relations.platforms.length > 0) {
    facts.push({
      label: "Platforms",
      value: <NameLinks links={relations.platforms.map((p) => ({ key: p.platform_id, href: `/platforms/${p.platform_id}`, name: p.platform_name }))} />,
    });
  }
  if (relations.companies.length > 0) {
    const roles = new Map<number, (string | null)[]>();
    for (const c of relations.companies) roles.set(c.company_id, [...(roles.get(c.company_id) ?? []), c.role]);
    facts.push({
      label: "Companies",
      value: (
        <ul>
          {relations.companies.map((c) => (
            <li key={`${c.company_id}-${c.role}`}>
              <Link href={libraryHref("company", c.company_id, { role: companyRoleFor(roles.get(c.company_id) ?? []) })} className={NAME_LINK}>
                {c.name}
              </Link>
              {c.role && <small className="text-faint-foreground"> · {c.role}</small>}
            </li>
          ))}
        </ul>
      ),
    });
  }
  return facts;
}

const NAME_LINK = "font-semibold text-foreground underline decoration-gotm decoration-2 underline-offset-3 hover:text-highlight";

function NameLinks({ links }: { links: { key: number; href: string; name: string }[] }) {
  return (
    <span>
      {links.map((link, i) => (
        <span key={link.key}>
          {i > 0 && ", "}
          <Link href={link.href} className={NAME_LINK}>
            {link.name}
          </Link>
        </span>
      ))}
    </span>
  );
}
