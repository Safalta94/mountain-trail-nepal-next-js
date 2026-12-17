import Image from "next/image";
import type { ServiceGuides } from "@/lib/api/service";

interface GuideCardProps {
  guide: ServiceGuides["items"][number];
  overlayId: string;
  isOpen: boolean;
  onToggle: () => void;
  sizes: string;
}

export function GuideCard({
  guide,
  overlayId,
  isOpen,
  onToggle,
  sizes,
}: GuideCardProps) {
  return (
    <article className="service-guides__card">
      <Image
        src={guide.image}
        alt={`Portrait of ${guide.name}`}
        fill
        sizes={sizes}
        className="service-guides__photo"
      />

      <div
        id={overlayId}
        className="service-guides__overlay"
        data-open={isOpen}
        aria-hidden={!isOpen}
      >
        <div className="service-guides__bio">
          <h3>{guide.name}</h3>
          <p>{guide.bio}</p>
        </div>
      </div>

      <span className="service-guides__glass service-guides__name">
        {guide.name}
      </span>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={overlayId}
        aria-label={
          isOpen ? `Close bio of ${guide.name}` : `Read bio of ${guide.name}`
        }
        onClick={onToggle}
        className="service-guides__glass service-guides__toggle"
      >
        {isOpen ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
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
            alt="Plus Icon"
            aria-hidden="true"
            width={14}
            height={14}
          />
        )}
      </button>

      <span className="service-guides__glass service-guides__role">
        {guide.role}
      </span>
    </article>
  );
}
