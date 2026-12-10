import { Section, SectionHeading } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";

// Next renders this for any notFound() call and returns a real 404 status,
// which keeps unmatched slugs out of search results instead of getting
// indexed as soft-404 200 pages.
export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main>
      <Section
        className="pb-15 min-h-[50vh]"
        containerClassName="flex flex-col items-center justify-center"
      >
        <SectionHeading
          as="h1"
          eyebrow="404 Error"
          title="Page Not Found"
          description="Sorry, the page you're looking for doesn't exist or has been moved."
          className="mb-5!"
        />
        <div className="text-center">
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </Section>
    </main>
  );
}