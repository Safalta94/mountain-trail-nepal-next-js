"use client";

import { Geist } from "next/font/google";
import { Section } from "@/components/layouts/section";
import { Button } from "@/components/ui/button";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="font-primary">
        <title>Something went wrong | Mountain Trail Nepal</title>
        <main>
          <Section
            className="min-h-screen"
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
                Sorry, the site couldn’t load right now. Please try again in a moment.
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
      </body>
    </html>
  );
}
