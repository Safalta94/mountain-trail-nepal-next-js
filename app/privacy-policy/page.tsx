import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, SectionHeading } from "@/components/layouts/section";
import { getPrivacyPolicy } from "@/lib/api/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Mountain Trail Nepal collects, uses and protects your data.",
};

export default async function PrivacyPolicy() {
  const policy = await getPrivacyPolicy();
  if (!policy) notFound();

  return (
    <Section className="py-10 md:py-20" containerClassName="!max-w-[800px]">
      <SectionHeading as="h1" title={policy.title} />
      <div
        className="blog-content__text [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-2xl"
        dangerouslySetInnerHTML={{ __html: policy.content }}
      />
    </Section>
  );
}
