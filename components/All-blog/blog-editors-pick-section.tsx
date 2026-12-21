import { CmsImage } from "@/components/ui/cms-image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/layouts/section";
import { Reveal } from "@/components/ui/reveal";
import type { BlogEditorsPick } from "@/lib/api/blog";

const FALLBACK_EDITORS_PICK: BlogEditorsPick = {
  title: "Editor’s pick",
  items: [
    {
      title: "Discover nepal beyond the mountains",
      description:
        "From peaceful villages and scenic trails to wellness retreats and cultural experiences, discover the many ways to experience Nepal.",
      category: "Adventure & Hiking",
      date: "May 15",
      image: "/images/blog/editors-pick-1.jpg",
      image_alt: "Woman meditating on a grassy hillside",
      cta_label: "Read more",
      href: "/discover-nepal-beyond-the-mountains",
    },
    {
      title: "Discover nepal beyond the mountains",
      description:
        "From peaceful villages and scenic trails to wellness retreats and cultural experiences, discover the many ways to experience Nepal.",
      category: "Adventure & Hiking",
      date: "May 15",
      image: "/images/blog/editors-pick-2.jpg",
      image_alt: "Woman practising a yoga arm balance",
      cta_label: "Read more",
      href: "/discover-nepal-beyond-the-mountains-2",
    },
  ],
};

function ArrowRight() {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6h10M6.5 1.5 11 6l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BlogEditorsPickSectionProps {
  editorsPick?: BlogEditorsPick;
}

export function BlogEditorsPickSection({
  editorsPick = FALLBACK_EDITORS_PICK,
}: BlogEditorsPickSectionProps) {
  return (
    <Section id="editors-pick" className="editors-pick__section">
      <Reveal>
        <SectionHeading
          as="h2"
          align="left"
          title={editorsPick.title}
          className="mb-0!"
        />
      </Reveal>

      <div className="editors-pick__grid">
        {editorsPick.items.map((item, i) => (
          <Reveal
            as="article"
            key={`${item.href}-${i}`}
            className="editors-pick__card"
            delay={(i % 2) * 150}
          >
            <Link
              href={item.href}
              className="editors-pick__media"
              tabIndex={-1}
              aria-hidden="true"
            >
              <CmsImage
                src={item.image}
                alt={item.image_alt}
                fill
                sizes="(min-width: 1280px) 333px, (min-width: 640px) 50vw, 100vw"
              />
            </Link>

            <div className="editors-pick__body">
              <div className="editors-pick__text">
                <div className="blog__meta">
                  <p className="blog__category">{item.category}</p>
                  <p className="blog__date">{item.date}</p>
                </div>

                <h3 className="editors-pick__title">
                  <Link href={item.href}>{item.title}</Link>
                </h3>

                <p className="blog__excerpt">{item.description}</p>
              </div>

              <div className="testimonials__divider" aria-hidden="true" />

              <div className="editors-pick__link">
                <Link href={item.href}>
                  <span>{item.cta_label}</span>
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}