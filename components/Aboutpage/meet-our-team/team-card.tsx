import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import type { TeamMember } from "@/lib/api/meet-our-team";

interface TeamCardProps {
  member: TeamMember;
  bioId: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function TeamCard({ member, bioId, isOpen, onToggle }: TeamCardProps) {
  // The bio is shown inside a <p>, so drop the CMS <p> tags
  const bio = member.short_content.replace(/<\/?p>/g, "").trim();

  return (
    <article className="service-guides__card">
      <CmsImage
        src={member.featured_image}
        // The name is shown on the card
        alt=""
        fill
        sizes="(min-width: 1024px) 437px, (min-width: 640px) 50vw, 100vw"
        className="service-guides__photo"
      />

      {bio && (
        <div
          id={bioId}
          className="service-guides__overlay"
          data-open={isOpen}
          aria-hidden={!isOpen}
        >
          <div className="service-guides__bio">
            <h3 dangerouslySetInnerHTML={{ __html: member.title }} />
            <p dangerouslySetInnerHTML={{ __html: bio }} />
          </div>
        </div>
      )}

      <span
        className="service-guides__glass service-guides__name"
        dangerouslySetInnerHTML={{ __html: member.title }}
      />

      {bio && (
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={bioId}
          onClick={onToggle}
          className="service-guides__glass service-guides__toggle"
        >
          <span
            className="sr-only"
            dangerouslySetInnerHTML={{
              __html: `${isOpen ? "Close" : "Read"} bio of ${member.title}`,
            }}
          />
          {isOpen ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5L12.5 12.5M12.5 1.5L1.5 12.5"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <Image
              src="/images/services/plus.svg"
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
            />
          )}
        </button>
      )}

      {member.designation && (
        <span
          className="service-guides__glass service-guides__role"
          dangerouslySetInnerHTML={{ __html: member.designation }}
        />
      )}
    </article>
  );
}
