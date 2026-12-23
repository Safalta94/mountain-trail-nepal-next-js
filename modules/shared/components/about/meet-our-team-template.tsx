import { TeamSection } from "@/components/Aboutpage/meet-our-team/team-section";
import { CmsPageHero } from "@/components/ui/cms-page-hero";
import type { MeetOurTeamPage } from "@/lib/api/meet-our-team";

interface MeetOurTeamTemplateProps {
  page: MeetOurTeamPage | null;
}

export default function MeetOurTeamTemplate({ page }: MeetOurTeamTemplateProps) {
  return (
    <>
      <CmsPageHero
        id="team-hero"
        page={page}
        fallbackTitle="Meet the people who make every journey meaningful"
      />
      <TeamSection members={page?.our_team} />
    </>
  );
}
