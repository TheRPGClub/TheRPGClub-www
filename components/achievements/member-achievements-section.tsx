import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MemberAchievementSummary } from "@/lib/api/types";
import { memberAchievementsHref } from "@/lib/achievements";
import {
  SectionHeading,
  headingLinkClass,
} from "@/components/templates/page-header";
import { BinderTotals, LinkedAccountChips } from "./member-binder";

// The Achievements department on a member's profile, built from the
// binder's pieces: their totals and Linked Accounts, and a link into the
// binder. Rendered only when the summary read answers 200 (the member has
// a Linked Account).
export function MemberAchievementsSection({
  summary,
}: {
  summary: MemberAchievementSummary;
}) {
  const userId = summary.user.user_id;
  const href = memberAchievementsHref(userId);
  const linked = summary.linked_accounts.map((a) => a.provider);

  return (
    <section aria-labelledby="achievements" data-slot="member-achievements" className="space-y-5">
      <SectionHeading
        title={<span id="achievements">Achievements</span>}
        count={summary.totals.unlocks}
        action={
          <Link href={href} data-slot="heading-link" className={headingLinkClass}>
            See all
            <ArrowRight aria-hidden />
          </Link>
        }
      />
      <div className="flex flex-col gap-5 rounded-md bg-card px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-7">
        <BinderTotals totals={summary.totals} linked={linked} className="w-full max-w-[24rem]" />
        <LinkedAccountChips accounts={summary.linked_accounts} />
      </div>
    </section>
  );
}
