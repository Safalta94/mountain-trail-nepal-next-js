import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getAllBlogSlugs, getBlogBySlug } from "@/lib/api/single-blog";
import BlogDetailTemplate from "@/modules/shared/blog/template/blog-detail-template";

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return (slugs.length ? slugs : ["placeholder"]).map((slug) => ({ slug }));
}

export default function BlogSinglePage({
  params,
}: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<BlogSkeleton />}>
      <BlogContent params={params} />
    </Suspense>
  );
}

async function BlogContent({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) notFound();

  return <BlogDetailTemplate blog={blog} />;
}

function BlogSkeleton() {
  return <div className="h-64 animate-pulse" />;
}