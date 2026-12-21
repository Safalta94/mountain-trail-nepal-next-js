import Image from "next/image";
import type { ServiceGuides } from "@/lib/api/service";
import { decodeHtml } from "@/lib/utils";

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
  // Plain text for the alt and aria-label
  const name = decodeHtml(guide.name);

  return (
    <article
      className="service-guides__card"
      data-no-photo={!guide.image || undefined}
    >
      {guide.image && (
        <Image
          src={guide.image}
          alt={`Portrait of ${name}`}
          fill
          sizes={sizes}
          className="service-guides__photo"
        />
      )}

      {guide.bio && (
        <div
          id={overlayId}
          className="service-guides__overlay"
          data-open={isOpen}
          aria-hidden={!isOpen}
        >
          <div className="service-guides__bio">
            <h3 dangerouslySetInnerHTML={{ __html: guide.name }} />
            <p dangerouslySetInnerHTML={{ __html: guide.bio }} />
          </div>
        </div>
      )}

      <span
        className="service-guides__glass service-guides__name"
        dangerouslySetInnerHTML={{ __html: guide.name }}
      />

      {guide.bio && (
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={overlayId}
          aria-label={
            isOpen ? `Close bio of ${name}` : `Read bio of ${name}`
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
              alt=""
              aria-hidden="true"
              width={14}
              height={14}
            />
          )}
        </button>
      )}

      {guide.role && (
        <span
          className="service-guides__glass service-guides__role"
          dangerouslySetInnerHTML={{ __html: guide.role }}
        />
      )}
    </article>
  );
}