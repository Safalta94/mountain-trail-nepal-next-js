import { BlogArticlesSection } from "@/components/All-blog/blog-articles-section";
import { BlogEditorsPickSection } from "@/components/All-blog/blog-editors-pick-section";
import { CmsPageHero } from "@/components/ui/cms-page-hero";
import type { BlogsPage } from "@/lib/api/blog";

interface BlogsTemplateProps {
  page: BlogsPage | null;
}

export default function BlogsTemplate({ page }: BlogsTemplateProps) {
  return (
    <>
      <CmsPageHero id="blog-hero" page={page} />
      <BlogEditorsPickSection posts={page?.editor_pick_blogs || []} />
      <BlogArticlesSection
        posts={page?.["all-blogs"] || []}
        categories={page?.["blogs-category"] || []}
      />
    </>
  );
}
