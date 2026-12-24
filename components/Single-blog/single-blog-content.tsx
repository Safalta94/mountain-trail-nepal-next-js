import Image from "next/image";
import { CmsImage } from "@/components/ui/cms-image";
import { Fancybox } from "@/components/ui/fancybox";
import { Reveal } from "@/components/ui/reveal";
import { BlogSidebar } from "@/components/Single-blog/blog-sidebar";
import { getBlogSections, type BlogImage } from "@/lib/api/single-blog";
import { decodeHtml } from "@/lib/utils";

// Static codes
// Read time is hidden for now. To show it, uncomment it here and in blog-sidebar.tsx.
// const READ_TIME = "9 minutes";

interface SingleBlogContentProps {
  title: string;
  content: string;
}

interface BlogFigureProps {
  image: BlogImage;
  gallery?: string;
}

function BlogFigure({ image, gallery }: BlogFigureProps) {
  const alt = decodeHtml(image.alt);
  const picture = (
    <CmsImage
      src={image.src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 750px, 100vw"
    />
  );

  return (
    <figure className="blog-content__figure">
      {gallery ? (
        <a
          href={image.src}
          data-fancybox={gallery}
          aria-label={alt ? `View larger image: ${alt}` : "View larger image"}
          className="blog-content__image"
        >
          {picture}
        </a>
      ) : (
        <div className="blog-content__image">{picture}</div>
      )}
      {image.caption && (
        <figcaption dangerouslySetInnerHTML={{ __html: image.caption }} />
      )}
    </figure>
  );
}

export function SingleBlogContent({ title, content }: SingleBlogContentProps) {
  const sections = getBlogSections(content);
  const toc = sections
    .filter((section) => section.title)
    .map((section) => ({ id: section.id, label: section.title }));

  return (
    <section id="blog-content" className="blog-content__section">
      <div className="container-med">
        <div className="blog-content__layout">
          <BlogSidebar
            toc={toc}
            // readTime={READ_TIME}
            title={decodeHtml(title)}
          />

          <div className="blog-content__main">
            {sections.map((section) => (
              <Reveal key={section.id} className="blog-content__block">
                {section.title && (
                  <h2
                    id={section.id}
                    className="blog-content__title"
                    dangerouslySetInnerHTML={{ __html: section.title }}
                  />
                )}

                <div className="blog-content__body">
                  {section.blocks.map((block, i) => {
                    if (block.type === "html") {
                      return (
                        <div
                          key={i}
                          className="blog-content__text"
                          dangerouslySetInnerHTML={{ __html: block.html }}
                        />
                      );
                    }

                    if (block.type === "images") {
                      return block.images.length === 1 ? (
                        <BlogFigure key={i} image={block.images[0]} />
                      ) : (
                        <Fancybox key={i} className="blog-content__gallery">
                          {block.images.map((image, index) => (
                            <BlogFigure
                              key={`${image.src}-${index}`}
                              image={image}
                              gallery={`${section.id}-${i}`}
                            />
                          ))}
                        </Fancybox>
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
                        <p dangerouslySetInnerHTML={{ __html: block.html }} />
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