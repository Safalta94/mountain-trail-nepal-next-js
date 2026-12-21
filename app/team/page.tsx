import type { Metadata } from "next";
import { getMeetOurTeamPage } from "@/lib/api/meet-our-team";
import MeetOurTeamTemplate from "@/modules/shared/components/about/meet-our-team-template";

export const metadata: Metadata = {
  title: "Meet Our Team",
  description:
    "Meet the passionate local people who make every Mountain Trail journey meaningful.",
};

// The CMS data is fetched per request (no-store), so let this route block
// on the server instead of requiring an instant static shell.
export const instant = false;

export default async function MeetOurTeam() {
  const page = await getMeetOurTeamPage();

  return <MeetOurTeamTemplate page={page} />;
}