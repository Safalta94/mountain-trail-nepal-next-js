
import { cn } from "@/lib/utils";
import { LettersSlideUp } from "@/components/ui/letters-slide-up";
import { Reveal } from "@/components/ui/reveal";
import { Fragment } from "react";

type SectionProps = {
  id?: string;
  className?: string;
  containerClassName?: string;
  "aria-label"?: string;
  children: React.ReactNode;
};

export function Section({
  className,
  containerClassName,
  children,
  id,
  "aria-label": ariaLabel,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("md:py-20", className)}
    >
      <div className={cn("container", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string | string[];
  description?: string;
  align?: "center" | "left";
  /** Which heading tag to render. Use "h1" once per page. */
  as?: "h1" | "h2";
  className?: string;
  textClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  inlineTitle?: boolean;
};

const headingSizes = {
  h1: "text-[34px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] md:tracking-[-1px]",
  h2: "text-[30px] leading-[34px] tracking-[-0.5px] md:text-[44px] md:leading-[47px] md:tracking-[-1px]",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as = "h2",
  className,
  textClassName,
  titleClassName,
  descriptionClassName,
  inlineTitle = false,
}: SectionHeadingProps) {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <div
      className={cn(
        "mb-7 max-w-[600px] md:mb-[45px] md:mb-9",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <span
            className={cn(
              "text-trim mb-2 block font-primary text-[10px] font-semibold uppercase leading-5 tracking-[1.5px] text-body md:mb-3 md:text-[11px] md:leading-7 md:tracking-[2px]",
              textClassName,
            )}
          >
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <LettersSlideUp
        as={as}
        className={cn(
          "font-secondary font-normal text-heading [&_*]:leading-[inherit]",
          headingSizes[as],
          textClassName,
          titleClassName,
        )}
      >
        {lines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 ? " " : null}
            <span
              className={inlineTitle ? undefined : "block"}
              dangerouslySetInnerHTML={{ __html: line }}
            />
          </Fragment>
        ))}
      </LettersSlideUp>

      {description ? (
        <Reveal delay={250}>
          <p
            className={cn(
              "mt-3 font-primary text-sm leading-[22px] text-body md:mt-5 md:text-base md:leading-6",
              textClassName,
              descriptionClassName,
            )}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: description,
              }}
            />
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
