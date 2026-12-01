import type { Metadata } from "next";

import { ABOUT_PATH, DEVELOPERS, developerLinks } from "@/lib/about";
import { fetchMembersByDiscordId } from "@/lib/api/members";
import { fetchPatches } from "@/lib/api/patches";
import { fetchStatusCheck } from "@/lib/api/service-status";
import { fetchVersions } from "@/lib/api/versions";
import { featureView } from "@/lib/features";
import { patchPath } from "@/lib/patch-notes/paths";
import { getSession } from "@/lib/session";
import { AboutPage } from "@/components/about/about-page";
import { PatchNotesFrame } from "@/components/patch-notes/patch-notes-frame";

// About (spec api#535): a plain public page, not a Feature. A Visitor gets
// the public frame, a Member the app shell, as Patch Notes does. "Latest:
// Patch N" shows when the reader can open Patch Notes (a Visitor's read is
// not found unless that Feature is Live). The Feedback Board line shows only
// to a reader who can open it (signed in). The service status is drawn
// here, then refreshed by the page through /api/about/status.
export const metadata: Metadata = { title: "About · The RPG Club" };

export default async function About() {
  const session = await getSession();
  const features = session && featureView(session.features);
  const canReadPatches = !features || features.canOpen("patch_notes");
  const [patches, versions, status, members] = await Promise.all([
    canReadPatches ? fetchPatches() : null,
    fetchVersions(),
    fetchStatusCheck(),
    session ? fetchMembersByDiscordId(DEVELOPERS.map((d) => d.discordId)) : null,
  ]);
  const newest = Array.isArray(patches) ? patches[0] : undefined;

  return (
    <PatchNotesFrame session={session} path={ABOUT_PATH}>
      <AboutPage
        latestPatch={newest ? { number: newest.number, href: patchPath(newest.number) } : null}
        versions={versions}
        status={status}
        developers={developerLinks(!!session, members)}
        canOpenFeedback={!!features?.canOpen("feedback")}
      />
    </PatchNotesFrame>
  );
}
