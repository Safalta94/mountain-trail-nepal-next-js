import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { resolveSlug } from "@/lib/api/resolve-slug";
import BlogDetailTemplate from "@/modules/shared/blog/template/blog-detail-template";
import DestinationDetailTemplate from "@/modules/shared/destinations/template/destination-detail-template";
import ExperienceDetailTemplate from "@/modules/shared/experiences/template/experience-detail-template";
import ServiceDetailTemplate from "@/modules/shared/services/template/service-detailed-template";
import { decodeHtml } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const content = await resolveSlug(slug);

  if (!content) notFound();

  const title =
    content.type === "service"
      ? content.data.service.name
      : content.type === "destination"
        ? content.data.name
        : content.data.title;

  return { title: decodeHtml(title) };
}

export default function SlugPage({ params }: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<SlugSkeleton />}>
      <SlugContent params={params} />
    </Suspense>
  );
}

async function SlugContent({
  params,
}: {
  params: PageProps<"/[slug]">["params"];
}) {
  const { slug } = await params;
  const content = await resolveSlug(slug);

  if (!content) notFound();

  if (content.type === "service") {
    return <ServiceDetailTemplate service={content.data} />;
  }

  if (content.type === "destination") {
    return <DestinationDetailTemplate destination={content.data} />;
  }

  if (content.type === "blog") {
    return <BlogDetailTemplate blog={content.data} />;
  }

  return <ExperienceDetailTemplate trip={content.data} />;
}

function SlugSkeleton() {
  return <div className="h-64 animate-pulse" />;
}
