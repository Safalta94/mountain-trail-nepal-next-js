import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Reveal } from "@/components/ui/reveal";
import { BlogSidebar } from "@/components/Single-blog/blog-sidebar";
import type { BlogContent, BlogContentBlock } from "@/lib/api/single-blog";

interface SingleBlogContentProps {
  title: string;
  content: BlogContent;
}

type BodyGroup =
  | { type: "paragraphs"; items: string[] }
  | Exclude<BlogContentBlock, { type: "paragraph" }>;

function groupBlocks(blocks: BlogContentBlock[]): BodyGroup[] {
  const groups: BodyGroup[] = [];

  for (const block of blocks) {
    if (block.type === "paragraph") {
      const last = groups[groups.length - 1];
      if (last && last.type === "paragraphs") {
        last.items.push(block.text);
      } else {
        groups.push({ type: "paragraphs", items: [block.text] });
      }
    } else {
      groups.push(block);
    }
  }

  return groups;
}

export function SingleBlogContent({ title, content }: SingleBlogContentProps) {
  const toc = content.sections.map((s) => ({
    id: s.id,
    label: s.toc_label ?? s.title,
  }));

  return (
    <section id="blog-content" className="blog-content__section">
      <div className="container-med">
        <div className="blog-content__layout">
          <BlogSidebar toc={toc} readTime={content.read_time} title={title} />

          <div className="blog-content__main">
            {content.sections.map((section) => (
              <Reveal key={section.id} className="blog-content__block">
                <h2 id={section.id} className="blog-content__title">
                  {section.title}
                </h2>

                <div className="blog-content__body">
                  {groupBlocks(section.blocks).map((group, i) => {
                    if (group.type === "paragraphs") {
                      return (
                        <div key={i} className="blog-content__text">
                          {group.items.map((text, j) => (
                            <p key={j}>{text}</p>
                          ))}
                        </div>
                      );
                    }

                    if (group.type === "image") {
                      return (
                        <figure key={i} className="blog-content__figure">
                          <div className="blog-content__image">
                            <CmsImage
                              src={group.src}
                              alt={group.alt}
                              fill
                              sizes="(min-width: 1024px) 750px, 100vw"
                            />
                          </div>
                          {group.caption && (
                            <figcaption>{group.caption}</figcaption>
                          )}
                        </figure>
                      );
                    }

                   return (
                    <blockquote key={i} className="blog-content__quote">
                        <span className="blog-content__quote-icon" aria-hidden="true">
                        <Image
                            src="/images/single-blog/quote.svg"
                            alt="Opening quotation mark"
                            width={15}
                            height={25}
                        />
                        <Image
                            src="/images/single-blog/quote.svg"
                            alt="Opening quotation mark"
                            width={15}
                            height={25}
                        />
                        </span>
                        <p>{group.text}</p>
                    </blockquote>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}