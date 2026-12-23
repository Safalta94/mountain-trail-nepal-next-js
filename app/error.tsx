"use client";

import { Section } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";

export default function Error({ retry }: { retry: () => void }) {
  return (
    <main>
      <Section
        className="pb-15 min-h-[50vh]"
        containerClassName="flex flex-col items-center justify-center"
      >
        <div className="mx-auto mb-5 max-w-[600px] text-center">
          <p className="text-trim mb-2 block font-primary text-[10px] font-semibold uppercase leading-5 tracking-[1.5px] text-body md:mb-3 md:text-[11px] md:leading-7 md:tracking-[2px]">
            Error
          </p>
          <h1 className="font-secondary text-[34px] font-normal leading-[38px] tracking-[-0.5px] text-heading md:text-[56px] md:leading-[62px] md:tracking-[-1px]">
            Something went wrong
          </h1>
          <p className="mt-3 font-primary text-sm leading-[22px] text-body md:mt-5 md:text-base md:leading-6">
            Sorry, this page couldn’t load right now. Please try again in a moment.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={() => retry()}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Back to Home
          </Button>
        </div>
      </Section>
    </main>
  );
}
